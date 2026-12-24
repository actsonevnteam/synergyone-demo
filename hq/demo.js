/* The trial copy of HQ: the real pages on recorded sample answers. Nothing is sent or saved anywhere. */
;(() => {
  const AT = Date.parse('2026-12-24T05:31:32.210Z'), born = Date.now(), Real = Date
  // The answers belong to one day, so the clock starts there.
  const now = () => AT + (Real.now() - born)
  window.Date = class extends Real {
    constructor(...a) { a.length ? super(...a) : super(now()) }
    static now() { return now() }
  }
  // The same name on both sides: the path with its filters in one order, empty ones left out.
const nameOf = (path) => {
  const [p, q = ''] = path.split('?')
  const list = [...new URLSearchParams(q)].filter(([, v]) => v).map(([k, v]) => k + '=' + v).sort()
  const s = p + '?' + list.join('&')
  let a = 0xdeadbeef, b = 0x41c6ce57
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677) }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909)
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)
  return (b >>> 0).toString(36) + (a >>> 0).toString(36)
}

  const box = { get: (k) => { try { return JSON.parse(localStorage.getItem('hq.demo.' + k)) } catch { return null } }, set: (k, v) => { try { localStorage.setItem('hq.demo.' + k, JSON.stringify(v)) } catch {} } }
  const people = ['NV-0001', 'NV-0041'], asked = new URLSearchParams(location.search).get('lang')
  const known = ['vi', 'en', 'ko'], first = known.includes(asked) ? asked : (navigator.languages || []).map((l) => l.slice(0, 2)).find((l) => known.includes(l)) || 'vi'
  if (known.includes(asked)) box.set('prefs', { ...box.get('prefs'), lang: asked })
  const prefs = () => ({ landing: 'dashboard', lang: first, ...box.get('prefs') })
  const who = () => (people.includes(box.get('person')) ? box.get('person') : people[0])
  const T = { save: { vi: 'Đây là bản xem thử nên không lưu thay đổi.', en: 'This is a trial copy, so changes are not saved.', ko: '체험용 화면이라 변경 내용은 저장되지 않습니다.' }, none: { vi: 'Bản xem thử chưa có sẵn số cho bộ lọc này. Chọn kỳ, brand hoặc kênh khác.', en: 'The trial copy has no figures for this filter. Pick another period, brand or channel.', ko: '체험용 화면에는 이 필터의 데이터가 없습니다. 다른 기간, 브랜드 또는 채널을 선택하세요.' }, who: { vi: 'Bản xem thử chỉ có hai người mẫu: Hà Linh và Hoàng Long.', en: 'The trial copy has two sample people only: Hà Linh and Hoàng Long.', ko: '체험용 화면에는 샘플 사용자 두 명(Hà Linh, Hoàng Long)만 있습니다.' } }
  const say = (k) => T[k][prefs().lang] || T[k].vi
  const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  const no = (k, status = 422) => reply({ error: { code: 'demo', message: say(k) } }, status)
  const web = window.fetch.bind(window), files = new Map()
  const file = (f) => { if (!files.has(f)) files.set(f, web(f).then((r) => (r.ok ? r.json() : null), () => (files.delete(f), null))); return files.get(f) }
  const mine = (f) => file('data/' + who() + '/' + f + '.json')
  const fold = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
  async function answer(method, path, body) {
    const [p, q = ''] = path.split('?'), ask = new URLSearchParams(q)
    if (method !== 'GET') {
      if (p === '/me/prefs') { const v = JSON.parse(body || '{}').changes || {}; box.set('prefs', { ...box.get('prefs'), ...Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.value])) }); return reply({ prefs: prefs() }) }
      if (p.startsWith('/session/as/')) { const id = p.split('/').pop(); if (!people.includes(id)) return no('who'); box.set('person', id); return reply({}) }
      if (p === '/session/end') return reply({})
      // Opening a promotion checks it as it stands. That answer was recorded, a changed one was not.
      if (p === '/promos/check') { const b = JSON.parse(body || '{}'), got = b.ops?.length ? null : await mine(nameOf('/promos/check?id=' + b.id)); if (got) return reply(got) }
      // The same for a number of Control Center: what it does today was recorded, another value was not.
      if (p === '/settings/preview') { const v = Object.entries(JSON.parse(body || '{}').values || {}), got = v.length === 1 && (await mine(nameOf('/settings/preview?name=' + v[0][0]))); if (got && JSON.stringify(got.__value) === JSON.stringify(v[0][1])) return reply(got) }
      return no('save')
    }
    if (p === '/me') { const me = await mine(nameOf('/me')); return me ? reply({ ...me, prefs: prefs() }) : reply({}, 503) }
    if (p === '/session/people') { const r = await mine(nameOf(p)); return reply({ items: r.items.filter((x) => people.includes(x.id)) }) }
    if (p === '/records') {
      const r = await mine('records'), kinds = ask.get('kinds')?.split(','), ids = ask.get('ids')?.split(',')
      return reply({ seq: r.seq, items: r.items.filter((x) => (!kinds || kinds.includes(x.kind)) && (!ids || ids.includes(x.id)) && (ask.get('hidden') || !x.hidden)) })
    }
    if (p === '/search') {
      const words = fold(ask.get('q')).split(/\s+/).filter(Boolean), kinds = ask.get('kinds')?.split(',').filter(Boolean), found = {}, all = (await mine('search')) || []
      const hit = all.filter((i) => { const t = fold([i.name, i.note, ...(i.brands || [])].map((x) => (typeof x === 'string' ? x : JSON.stringify(x ?? ''))).join(' ')); return words.every((w) => t.includes(w)) && (!kinds?.length || kinds.includes(i.kind)) })
      const many = {}; for (const i of hit) found[i.kind] = (found[i.kind] || 0) + 1
      return reply({ items: hit.filter((i) => (many[i.kind] = (many[i.kind] || 0) + 1) <= +(ask.get('limit') || 6)), found })
    }
    const got = await mine(nameOf(path))
    if (!got) return no('none', 404)
    if (got.__status) { const { __status, ...rest } = got; return reply(rest, __status) }
    return reply(got)
  }
  window.fetch = (input, init = {}) => {
    const url = new URL(typeof input === 'string' ? input : input.url || String(input), location.href), i = url.pathname.indexOf('/api/v1')
    if (i < 0 || url.origin !== location.origin) return web(input, init)
    const path = url.pathname.slice(i + 7)
    if (/^\/(assets\/[0-9a-f]{64}|layouts\/models)\//.test(path)) return web('api/v1' + path)
    return answer((init.method || 'GET').toUpperCase(), path + url.search, init.body)
  }
  window.EventSource = class extends EventTarget {
    static CLOSED = 2
    readyState = 1
    constructor() { super(); setTimeout(() => this.onopen?.(new Event('open'))) }
    close() { this.readyState = 2 }
  }
  addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="api/v1/"]'); if (a && !a.href.includes('/assets/')) { e.preventDefault(); alert(say('save')) } }, true)
})()
