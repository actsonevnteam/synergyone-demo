/* The trial copy of HQ: the real pages on recorded sample answers. Nothing is sent anywhere. */
;(() => {
  const AT = Date.parse('2026-12-24T19:47:14.410Z'), born = Date.now(), Real = Date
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
  const T = { own: { vi: 'Người tạo, gửi hoặc sửa bản này không tự duyệt được. Nhờ người khác duyệt.', en: 'Whoever wrote, sent or changed this cannot approve it. Ask someone else.', ko: '작성, 요청 또는 수정한 사람은 직접 승인할 수 없습니다. 다른 사람에게 요청하세요.' }, save: { vi: 'Bản xem thử chưa làm được thao tác này.', en: 'This action is not available in the trial copy.', ko: '체험용 화면에서는 이 작업을 할 수 없습니다.' }, none: { vi: 'Bản xem thử chưa có sẵn số cho bộ lọc này. Chọn kỳ, brand hoặc kênh khác.', en: 'The trial copy has no figures for this filter. Pick another period, brand or channel.', ko: '체험용 화면에는 이 필터의 데이터가 없습니다. 다른 기간, 브랜드 또는 채널을 선택하세요.' }, who: { vi: 'Bản xem thử chỉ có hai người mẫu: Hà Linh và Hoàng Long.', en: 'The trial copy has two sample people only: Hà Linh and Hoàng Long.', ko: '체험용 화면에는 샘플 사용자 두 명(Hà Linh, Hoàng Long)만 있습니다.' } }
  const say = (k) => T[k][prefs().lang] || T[k].vi
  const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  const no = (k, status = 422) => reply({ error: { code: 'demo', message: say(k) } }, status)
  const web = window.fetch.bind(window), files = new Map()
  const file = (f) => { if (!files.has(f)) files.set(f, web(f).then((r) => (r.ok ? r.json() : null), () => (files.delete(f), null))); return files.get(f) }
  const mine = (f) => file('data/' + who() + '/' + f + '.json')
  const fold = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
  // What people add or change here stays in this browser tab, so the pages can be tried from end to end.
  const APPROVED = ['campaign', 'promo', 'launch'], PREFIX = { campaign: 'CD', promo: 'PM', launch: 'LC', work: 'VC' }, FREE = ['summary', 'lessons', 'tags', 'kv', 'image', 'owner', 'note']
  const over = (() => { try { return JSON.parse(sessionStorage.getItem('hq.demo.new')) } catch { return null } })() || { recs: {}, batches: {}, approvals: {}, seq: 1e6 }
  const store = () => { try { sessionStorage.setItem('hq.demo.new', JSON.stringify(over)) } catch {} }
  const base = async () => (await mine('records')) || { seq: 0, items: [] }
  // A removed record is kept as null.
  const all = async () => { const m = new Map((await base()).items.map((r) => [r.id, r])); for (const [id, r] of Object.entries(over.recs)) r ? m.set(id, r) : m.delete(id); return m }
  const under = (m, id) => { const kids = [...m.values()].filter((r) => r.parent === id).sort((a, b) => a.position - b.position); return kids.flatMap((k) => [k, ...under(m, k.id)]) }
  const streams = new Set()
  const tell = (recs) => { for (const r of recs) for (const s of streams) s.dispatchEvent(new MessageEvent('change', { data: JSON.stringify({ kind: 'record', id: r.id, revision: r.revision, seq: ++over.seq }) })) }
  function draft(m) {
    const at = new Date().toISOString(), before = {}, touched = new Map()
    const set = (id, r) => { if (!(id in before)) before[id] = over.recs[id] === undefined ? '' : over.recs[id]; over.recs[id] = r; r ? (m.set(id, r), touched.set(id, r)) : (m.delete(id), touched.delete(id)) }
    const change = (id, v) => set(id, { ...m.get(id), ...v, revision: m.get(id).revision + 1, updated: at })
    // A plan that was approved or waits needs a new look when what it holds changes.
    const reopen = (id) => { for (let r = m.get(id); r; r = m.get(r.parent)) if (APPROVED.includes(r.kind)) { if (['approved', 'pending'].includes(r.status)) change(r.id, { status: r.live ? 'changed' : 'draft' }); return } }
    const create = (o) => {
      const up = m.get(o.parent), like = [...m.values()].filter((r) => r.kind === o.kind), data = Object.fromEntries(Object.entries(o.data).filter(([, v]) => v !== null && v !== ''))
      const no = PREFIX[o.kind] ? PREFIX[o.kind] + '-' + String(Math.max(0, ...like.map((r) => +r.code.slice(3) || 0)) + 1).padStart(4, '0') : ''
      set(o.id, { id: o.id, kind: o.kind, parent: o.parent ?? null, code: no, brands: data.brands ?? (data.brand ? [data.brand] : up?.brands ?? []), status: APPROVED.includes(o.kind) ? 'draft' : '', revision: 1, position: like.filter((r) => r.parent === (o.parent ?? null)).length, hidden: false, author: who(), created: at, updated: at, data })
      if (['campaignBrand', 'promoShop', 'promoItem', 'wave', 'gift'].includes(o.kind)) reopen(o.parent)
    }
    const done = () => { const items = [...touched.values()], batch = crypto.randomUUID(); over.batches[batch] = before; over.seq++; store(); setTimeout(() => tell(items)); return { batch, seq: over.seq, items, issues: [] } }
    const drop = () => { for (const [k, r] of Object.entries(before)) r === '' ? delete over.recs[k] : (over.recs[k] = r) }
    return { set, change, reopen, create, done, drop, before }
  }
  const later = { base: [], baseline: null, days: 0, gain: null, missing: 0, note: 'Chiến dịch chưa bắt đầu.', percent: null, revenue: 0 }
  async function write(p, b) {
    const m = await all(), d = draft(m)
    if (p === '/batch') {
      if (b.dry) return reply({ batch: '', seq: over.seq, items: [], issues: [] })
      for (const o of b.ops) {
        if (o.op === 'create') { d.create(o); continue }
        const r = m.get(o.id); if (!r) return no('none', 404)
        if (o.op === 'patch') { const data = { ...r.data, ...o.changes }; for (const k in data) if (data[k] === null) delete data[k]
          d.change(o.id, { data, brands: data.brands ?? (data.brand ? [data.brand] : r.brands) }); if (!Object.keys(o.changes).every((k) => FREE.includes(k)) && !['budgetLine', 'milestone', 'work', 'focus'].includes(r.kind)) d.reopen(o.id) }
        else if (o.op === 'remove') { for (const k of under(m, o.id)) d.set(k.id, null); d.set(o.id, null) }
        else if (o.op === 'move') d.change(o.id, { position: o.position })
        else d.change(o.id, { hidden: o.op === 'hide' })
      }
      return reply(d.done())
    }
    const back = p.match(/^\/batch\/([^/]+)\/undo$/)
    if (back) { const was = over.batches[back[1]]; if (!was) return no('save'); for (const [id, r] of Object.entries(was)) r === '' ? delete over.recs[id] : (over.recs[id] = r); delete over.batches[back[1]]; store()
      const now = await all(), items = Object.keys(was).map((id) => now.get(id)).filter(Boolean), gone = Object.keys(was).filter((id) => !now.has(id)).map((id) => ({ id, revision: 1e9 })); setTimeout(() => tell([...items.map((r) => ({ ...r, revision: 1e9 })), ...gone])); return reply({ batch: '', seq: over.seq, items, issues: [] }) }
    const day = (from, n) => new Date(Date.parse(from) + n * 864e5).toISOString().slice(0, 10), id = () => crypto.randomUUID()
    const made = () => { if (!b.dry) return reply(d.done()); const items = Object.keys(d.before).map((k) => m.get(k)).filter(Boolean); d.drop(); return reply({ batch: '', seq: over.seq, items, issues: [] }) }
    if (p === '/plans/launch') {
      const { launch } = await mine('plans'), v = b.data, wide = v.campaign ? null : id()
      d.create({ id: b.id, kind: 'launch', parent: null, data: { ...v, campaign: v.campaign ?? wide } })
      for (const t of launch) {
        if (wide === null && ['campaign', 'campaignBrand'].includes(t.kind)) continue
        const data = Object.fromEntries(Object.entries(t.data).map(([k, x]) => [k, x?.days === undefined ? x : day(v.date, x.days)]))
        if (t.kind === 'campaign') Object.assign(data, { name: v.name, brands: [v.brand], owner: v.owner, channels: b.shops })
        if (t.kind === 'campaignBrand') Object.assign(data, { brand: v.brand, products: v.skus ?? [] })
        if (t.kind === 'wave') data.shops = b.shops
        d.create({ id: t.kind === 'campaign' ? wide : id(), kind: t.kind, parent: t.kind === 'campaign' ? null : t.own ? b.id : wide, data })
      }
      return made()
    }
    // A plan added here asks for the same work as the recorded plan nearest to it.
    if (p === '/plans/work' && b.dry) {
      const { work } = await mine('plans'), plan = m.get(b.parent), first = (r) => String(r.data.start ?? r.data.date).slice(0, 10)
      const like = work[b.parent] ? plan : [...m.values()].find((r) => work[r.id]?.length && r.kind === plan.kind && r.data.type === plan.data.type) ?? m.get('campaign-tet'), all = work[like.id], one = all[0]?.brand
      const jobs = like === plan ? all : plan.brands.flatMap((brand) => all.filter((x) => x.brand === one).map(({ products: _p, message: _m, ...x }) => ({ ...x, brand, due: day(first(plan), (Date.parse(x.due) - Date.parse(first(like))) / 864e5) })))
      return reply({ batch: '', seq: over.seq, issues: [], items: jobs.map((data) => ({ id: id(), kind: 'work', parent: b.parent, code: '', brands: [data.brand], status: '', revision: 0, position: 0, hidden: false, author: who(), data })) })
    }
    if (p === '/plans/duplicate') {
      const top = m.get(b.id), n = (Date.parse(b.start) - Date.parse(top.data.start)) / 864e5, ids = new Map([[top.id, id()]]), kids = under(m, top.id).filter((r) => !r.hidden && r.status !== 'cancelled' && r.data.state !== 'cancelled' && ['campaignBrand', 'promo', 'promoShop', 'promoItem', 'gift', 'milestone', 'work'].includes(r.kind))
      for (const r of kids) ids.set(r.id, id())
      const move = (x, k) => (typeof x === 'string' ? (ids.get(x) ?? (/^\d{4}-\d\d-\d\d/.test(x) ? day(x.slice(0, 10), n) + x.slice(10) : k === 'month' ? day(x + '-15', n).slice(0, 7) : x)) : Array.isArray(x) ? x.map((y) => move(y)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([q, y]) => [q, move(y, q)])) : x)
      for (const r of [top, ...kids]) {
        const blank = { campaign: ['summary'], promo: ['code'], promoShop: ['code'], promoItem: ['price'], milestone: ['doneAt'], work: ['blocked', 'result', 'version', 'sent', 'acked', 'agreed', 'made'] }[r.kind] ?? []
        const data = Object.fromEntries(Object.entries(r.data).filter(([k]) => !blank.includes(k)))
        if (r.id !== top.id && !ids.has(r.parent)) continue
        d.create({ id: ids.get(r.id), kind: r.kind, parent: ids.get(r.parent) ?? null, data: { ...move(data), ...(r === top && { name: data.name + ' (bản sao)' }), ...(r.kind === 'work' && { state: 'draft' }), ...(r.kind === 'milestone' && { done: false }) } })
      }
      return made()
    }
    const told = p.match(/^\/plans\/work\/([^/]+)\/state$/)
    if (told) { const r = m.get(told[1]); if (!r) return no('none', 404); d.change(r.id, { data: { ...r.data, ...Object.fromEntries(Object.entries(b).filter(([, x]) => x !== undefined && x !== null && x !== '')) } }); return made() }
    if (p === '/plans/send') {
      for (const o of b.new ?? []) d.create({ ...o, kind: 'work' })
      for (const id of [...(b.ids ?? []), ...(b.new ?? []).map((o) => o.id)]) { const r = m.get(id); if (!r) continue; const { sent: _s, agreed: _a, state: _t, version = 0, ...data } = r.data; d.change(id, { data: { ...r.data, state: 'sent', version: version + 1, sent: data } }) }
      return reply(d.done())
    }
    if (p === '/approvals') {
      const to = { submit: 'pending', withdraw: 'draft', cancel: 'cancelled', approve: 'approved', return: 'returned' }[b.verdict], items = []
      for (const { id } of b.items) { const r = m.get(id)
        if (!r || (b.verdict === 'approve' && r.author === who())) { items.push({ id, ok: false, error: { code: 'demo', message: say(r ? 'own' : 'none') } }); continue }
        const at = new Date().toISOString(), live = b.verdict === 'approve' ? { no: (r.live?.no ?? 0) + 1, at, by: who(), data: r.data } : r.live
        d.change(id, { status: b.verdict === 'withdraw' && r.live ? 'changed' : to, ...(live && { live }) })
        ;(over.approvals[id] ??= []).push({ id: crypto.randomUUID(), no: live?.no ?? 1, actor: who(), verdict: b.verdict, level: 'director', note: b.note ?? '', reasons: [], created: at })
        items.push({ id, ok: true, record: m.get(id) }) }
      d.done(); return reply({ items })
    }
  }
  /** Answers about what was added in this tab, in the shape the server gives for a plan that has not begun. */
  async function added(p, ask) {
    const id = p.match(/^\/(?:records|campaigns|promos|approvals)\/([^/?]+)/)?.[1] ?? ask.get('id') ?? ask.get('ids') ?? ask.get('of'), r = id && over.recs[id]
    if (p === '/budget') { const got = await mine(nameOf(p + '?' + ask)); if (!got?.rows) return
      const rows = [...got.rows], m = await all(), item = ask.get('item')
      for (const x of Object.values(over.recs)) { if (!x || (await base()).items.some((o) => o.id === x.id)) continue
        const none = { actual: 0, claim: 0, forecast: 0, granted: null, hidden: false, left: null, missing: 0, planned: 0, revision: x.revision, status: x.status, record: x.id }
        if (x.kind === 'budgetLine' && got.months.includes(x.data.month) && (!item || item === x.data.item)) { const plan = m.get(x.parent); let up = rows.find((o) => o.record === x.parent && o.brand === x.data.brand && (!o.month || o.month === x.data.month))
          if (!up) { const top = rows.find((o) => o.kind === 'brand' && o.brand === x.data.brand && (!o.month || o.month === x.data.month)); if (!top || !plan) continue; rows.push((up = { ...none, id: top.id + '/' + plan.id, parent: top.id, kind: 'campaign', record: plan.id, revision: plan.revision, status: plan.status, brand: x.data.brand, code: plan.code, name: plan.data.name, owner: plan.data.owner, end: plan.data.end, month: x.data.month })) }
          rows.push({ ...none, id: up.id + '/' + x.id, parent: up.id, kind: 'line', leaf: true, plan: x.parent, brand: x.data.brand, code: '', name: '', owner: up.owner, end: up.end, month: x.data.month, item: x.data.item, planned: x.data.planned ?? 0, actual: x.data.actual ?? null, ads: false, held: false, ended: false }) } }
      return reply({ ...got, rows }) }
    if (!id) return
    if (p === '/records/' + id) { const m = await all(), x = m.get(id); if (!x) return over.recs[id] === null ? no('none', 404) : undefined
      const kids = under(m, id); if (!r && !kids.some((k) => over.recs[k.id]) && !Object.values(over.recs).includes(null)) return
      const old = await mine(nameOf(p)), was = old && !old.__status ? old : null
      return reply({ ...x, children: kids, approvals: [...(was?.approvals ?? []), ...(over.approvals[id] ?? [])], comments: was?.comments ?? [] }) }
    if (!r || (await base()).items.some((o) => o.id === id)) return
    const span = { start: String(r.data.start ?? r.data.date ?? '').slice(0, 10), end: String(r.data.end ?? r.data.date ?? '').slice(0, 10) }, day = new Date().toISOString().slice(0, 10), kids = under(await all(), id)
    if (p.endsWith('/history')) return reply({ items: [{ action: 'record.create', at: r.created, batch: '', by: r.author, changes: [], kind: r.kind, name: r.data.name ?? r.data.title ?? '', record: id, revision: 1, seq: 1 }], next: null })
    if (p.endsWith('/uses')) return reply({ items: [], more: 0 })
    if (p.endsWith('/diff')) return reply({ authors: [r.author], back: true, can: false, why: say('own'), changes: [], hidden: 0, id, level: 'director', live: r.live ?? null, missing: [], name: r.data.name, note: false, reasons: [], record: r, revision: r.revision, status: r.status, totals: { now: {}, live: null }, with: [] })
    if (p === '/campaigns') { const parts = {}, brands = {}; let target = 0, budget = 0, planned = 0
      for (const b of r.brands) { const c = kids.find((k) => k.kind === 'campaignBrand' && k.data.brand === b)?.data ?? {}, spent = kids.filter((k) => k.kind === 'budgetLine' && k.data.brand === b).reduce((n, k) => n + (k.data.planned ?? 0), 0); parts[b] = { revenue: 0, shops: {}, target: c.target ?? null }; brands[b] = { actual: null, budget: c.budget ?? null, planned: spent }; target += c.target ?? 0; budget += c.budget ?? 0; planned += spent }
      return reply({ until: day, items: { [id]: { brands: r.brands, issues: [], money: { actual: null, ads: {}, brands, budget: budget || null, planned }, pace: null, parts, revenue: 0, target: target || null } } }) }
    if (p.startsWith('/campaigns/')) return reply({ brands: r.brands, byBrand: r.brands.map((brand) => ({ brand, effect: later, pace: null, target: null })), channels: [], days: [], effect: later, hidden: 0, lines: [], pace: null, promos: [], skus: [], span, target: null, until: day })
    if (p.startsWith('/promos/')) return reply({ brand: 0, cells: [], days: [], effect: later, over: false, quota: null, shops: [], skus: [], span, totals: { discount: 0, gross: 0, net: 0, refund: 0, returned: 0, units: 0, uses: 0 }, until: day, used: null })
    if (p === '/gifts') return reply({ day, items: [], target: null, usual: { rate: 40, reserve: 10 } })
    if (p === '/launches/ready') return reply({ day, items: [] })
  }
  // Read-only view derived from this trial's existing published target-year snapshots.
  // The API in the server build remains the sole authority for approvals and write access.
  async function trialExchange(ask) {
    const month = ask.get('month') || '2026-12'
    const tab = ask.get('tab')
    const me = await mine(nameOf('/me'))
    const allowed = ['control','goals','campaign','work','budget','promo','calendar','sales','dashboard','inventory','compare','inbox','ledger','syndication','focus']
    if (!allowed.includes(tab) || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return no('none',400)
    const can = (page, code, action = 'view', team) => me?.permits?.some(p =>
      p.tab === page && p.actions.includes(action) && (p.brands.includes('*') || p.brands.includes(code)) &&
      (!team || p.teams.includes('*') || p.teams.includes(team)))
    if (tab === 'control' && !can(tab,'','admin')) return no('none',403)
    const allRecords = [...(await all()).values()].filter(r => !r.hidden)
    const brands = allRecords.filter(r => r.kind === 'brand').map(r => r.data.code).filter(code => code && can(tab,code)).sort()
    const brand = ask.get('brand') || brands[0] || 'BBIA'
    if (!brands.includes(brand)) return no('none',403)
    const shops = allRecords.filter(r => r.kind === 'shop' && r.brands?.includes(brand)).map(r => ({id:r.id, name:r.data.name}))
    const fileName = {2026:'1a4r6581412gv2',2027:'1uuegw818xo305'}[month.slice(0,4)]
    const figures = ['goals','budget','dashboard','sales','ledger','compare'].includes(tab)
    const book = figures && who()==='NV-0001' && fileName ? await mine(fileName) : null
    const match = r => r.brand === brand && !r.channel && r.month === Number(month.slice(5))
    const targets = (book?.cells || []).filter(match)
    const actuals = (book?.actual?.cells || []).filter(match)
    const cutoff = book?.actual?.upto || '2026-12-24'
    const metrics = []
    const show = figures && can('goals',brand)
    const items = []
    // The second release of this 2026 snapshot changed only channel revenue.
    // All four team targets belong to the initial release.
    const version = book?.versions?.at(-1)?.no
    if (show && book && version) for (const metric of ['ad_gmv','ad_spend','live_gmv','live_hours']) {
      const rows = targets.filter(r => r.metric===metric)
      for (const row of rows.filter(t=>t.type || !rows.some(r=>r.type))) {
        const type = row.type || ''
        const team = row.team
        if (!can('goals',brand,'view',team)) continue
        const seen = book.acks?.find(a => a.team===team && a.no>=version)
        const actual = actuals.find(r => r.metric===metric && r.type===type)?.value ?? null
        metrics.push({metric,brand,team,type,value:row.value,actual,closed:actual,minute:false,
          targetVersion:'T'+version,ack:seen ? [seen.by, seen.at] : null,at:null,allocation:null})
      }
    }
    const net = tab==='goals' && can('sales',brand) ? actuals.find(r => r.metric==='revenue' && !r.team && !r.type)?.value ?? null : null
    return reply({brand,brands,month,shops,cutoff,net,items,metrics,plans:[],periods:[],
      canWrite:false,canSetDuration:false,canClose:false})
  }
  async function answer(method, path, body) {
    const [p, q = ''] = path.split('?'), ask = new URLSearchParams(q)
    if (method === 'GET' && p === '/exchange') return trialExchange(ask)
    if (method === 'GET' && p === '/assets/suggestions') return reply({ items: [], loose: [] })
    if (method !== 'GET') {
      if (p === '/me/prefs') { const v = JSON.parse(body || '{}').changes || {}; box.set('prefs', { ...box.get('prefs'), ...Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.value])) }); return reply({ prefs: prefs() }) }
      if (p.startsWith('/session/as/')) { const id = p.split('/').pop(); if (!people.includes(id)) return no('who'); box.set('person', id); return reply({}) }
      if (p === '/session/end') return reply({})
      // Opening a promotion checks it as it stands. That answer was recorded, a changed one was not.
      if (p === '/promos/check') { const b = JSON.parse(body || '{}'), got = b.ops?.length ? null : await mine(nameOf('/promos/check?id=' + b.id)); if (got) return reply(got)
        return reply({ issues: [], missing: [], reasons: [], level: 'director', note: false, lowest: {}, stock: { day: new Date().toISOString().slice(0, 10), units: {} } }) }
      // The same for a number of Control Center: what it does today was recorded, another value was not.
      if (p === '/settings/preview') { const v = Object.entries(JSON.parse(body || '{}').values || {}), got = v.length === 1 && (await mine(nameOf('/settings/preview?name=' + v[0][0]))); if (got && JSON.stringify(got.__value) === JSON.stringify(v[0][1])) return reply(got) }
      if (method === 'POST' && (/^\/batch(\/|$)/.test(p) || p === '/approvals' || p.startsWith('/plans/'))) { const done = await write(p, JSON.parse(body || '{}')); if (done) return done }
      return no('save')
    }
    { const own = await added(p, ask); if (own) return own }
    if (p === '/assets/nas') return no('save', 404)
    if (p === '/me') { const me = await mine(nameOf('/me')); return me ? reply({ ...me, prefs: prefs() }) : reply({}, 503) }
    if (p === '/session/people') { const r = await mine(nameOf(p)); return reply({ items: r.items.filter((x) => people.includes(x.id)) }) }
    if (p === '/records') {
      const r = { seq: over.seq, items: [...(await all()).values()] }, kinds = ask.get('kinds')?.split(','), ids = ask.get('ids')?.split(',')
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
    constructor() { super(); streams.add(this); setTimeout(() => this.onopen?.(new Event('open'))) }
    close() { this.readyState = 2; streams.delete(this) }
  }
  addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="api/v1/"]'); if (a && !a.href.includes('/assets/')) { e.preventDefault(); alert(say('save')) } }, true)
})()
