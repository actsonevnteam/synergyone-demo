/* SynergyOne Studio Design System — Complete Interactive Showcase
 * Covers all 11 interactive specification modules:
 *   Overview | Colors & Brand Gen | App Marks | Type & Grid | Header & Shell (Live Simulator)
 *   Data Panels & KPI (11.5cqi Tester) | Charts (6 Live Charts) | Calendar (Live 5 Views)
 *   Components, Tables & Forms | AI Agent & Mascot | i18n, A11y & Adoption
 */
(function () {
  const DS = window.__SYNERGYONE_DS__
  if (!DS) return
  const { tokens, i18n } = DS
  const VER = tokens.version.split('.').slice(0, 2).join('.')

  const SVG = {
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    panelLeft: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
    gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    external: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    searchX: '<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    arrowDownRight: '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    panelRight: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
    list: '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    kanban: '<rect width="5" height="16" x="3" y="4" rx="1"/><rect width="5" height="10" x="10" y="4" rx="1"/><rect width="5" height="13" x="17" y="4" rx="1"/>',
  }

  const ico = (name, size = 16) =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[name] || ''}</svg>`
  const esc = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

  // WCAG math (inline for offline file:// support)
  function hexRgb(h) { const c = h.replace('#', ''); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)] }
  function lum(hex) { const [r, g, b] = hexRgb(hex).map((v) => { const f = v / 255; return f <= 0.04045 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  function ratio(a, b) { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05) }
  function rgbHex(r, g, b) { const cl = (n) => Math.max(0, Math.min(255, Math.round(n))); return '#' + [cl(r), cl(g), cl(b)].map((n) => n.toString(16).padStart(2, '0')).join('') }
  function hexHsl(hex) {
    const [r, g, b] = hexRgb(hex).map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2
    let h = 0, s = 0
    if (max !== min) {
      const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60
      else if (max === g) h = ((b - r) / d + 2) * 60
      else h = ((r - g) / d + 4) * 60
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) }
  }
  function hslHex(h, s, l) {
    const hh = ((h % 360) + 360) % 360, ss = Math.max(0, Math.min(100, s)) / 100, ll = Math.max(0, Math.min(100, l)) / 100
    const c = (1 - Math.abs(2 * ll - 1)) * ss, x = c * (1 - Math.abs(((hh / 60) % 2) - 1)), m = ll - c / 2
    let r = 0, g = 0, b = 0
    if (hh < 60) [r, g, b] = [c, x, 0]; else if (hh < 120) [r, g, b] = [x, c, 0]; else if (hh < 180) [r, g, b] = [0, c, x]
    else if (hh < 240) [r, g, b] = [0, x, c]; else if (hh < 300) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x]
    return rgbHex((r + m) * 255, (g + m) * 255, (b + m) * 255)
  }
  function tune(h, s, l0, bg, minR, dir) {
    let l = l0
    for (let i = 0; i <= 80; i++) { const cand = hslHex(h, s, l); if (ratio(cand, bg) >= minR) return cand; l += dir; if (l < 5 || l > 97) break }
    return hslHex(h, s, Math.max(5, Math.min(97, l)))
  }
  function genCustomBrand(seedHex) {
    const { h, s, l } = hexHsl(seedHex), sat = Math.max(42, Math.min(82, s))
    const lSoft = hslHex(h, Math.min(85, sat + 10), 95), dSoft = hslHex(h, Math.max(32, Math.min(50, sat * 0.65)), 21)
    const dFg = tune(h, Math.max(30, Math.min(50, sat * 0.6)), 12, '#ffffff', 12, -1)
    return {
      hueDeg: h,
      light: {
        accent: tune(h, sat, Math.min(44, l), '#ffffff', 4.9, -1),
        'accent-deep': tune(h, Math.min(82, sat + 4), 34, lSoft, 5.5, -1),
        'accent-soft': lSoft, 'accent-line': hslHex(h, Math.min(72, sat), 78),
        'action-bg': tune(h, Math.max(28, Math.min(48, sat * 0.6)), 18, '#ffffff', 11, -1),
        'action-fg': '#ffffff',
        'action-hover': tune(h, Math.max(32, Math.min(54, sat * 0.65)), 28, '#ffffff', 7.5, -1),
      },
      dark: {
        accent: tune(h, Math.min(90, sat + 15), 76, '#1b1d25', 6.2, 1),
        'accent-deep': tune(h, Math.min(92, sat + 15), 85, dSoft, 7.0, 1),
        'accent-soft': dSoft, 'accent-line': hslHex(h, Math.max(38, Math.min(58, sat * 0.72)), 46),
        'action-bg': tune(h, Math.min(88, sat + 10), 89, dFg, 11, 1),
        'action-fg': dFg,
        'action-hover': tune(h, Math.min(88, sat + 12), 82, dFg, 8.5, 1),
      },
    }
  }

  const state = {
    lang: 'vi', theme: 'light', brand: 'pro', section: 'overview',
    collapsed: false, drawerOpen: false,
    // Colors
    customKey: 'finance', customHex: tokens.reservedHuesForNewApps[0].exampleLight, customApplied: false,
    // Header simulator
    simMode: '1440', // 1440 | short | 1000 | 760 | 390
    // Data Panels
    cqiWidth: 100, panelBentoSel: 'all',
    // Charts interactive state
    trendFocus: 7, stackPicked: -1, donutPicked: -1,
    // Calendar interactive state (ALL 5 VIEWS + Aux!)
    calView: 'month', // day | week | month | quarter | year
    calAux: 'grid', // grid | list | board
    calLayer: 'all',
    calFiltersOpen: false,
    calBrand: '',
    calDate: new Date(2026, 11, 22),
    // Components interactive state
    demoFilterOpen: true, demoFilterCount: 2, demoSeg: 'month', demoSwitch: true, demoChecks: [true, false, true],
    demoMascotState: 'idle',
    i18nQuery: '', checks: {}, toastTimer: null,
  }

  try { state.checks = JSON.parse(localStorage.getItem('studio2.checklist') || '{}') } catch {}
  const L = (vi, en, ko) => (state.lang === 'en' ? en : state.lang === 'ko' ? ko : vi)
  // Sample numbers are written the Vietnamese way (1.245,5). English and Korean swap the two marks.
  const num = (s) => (state.lang === 'vi' ? s : s.replace(/[.,]/g, (c) => (c === '.' ? ',' : '.')))
  // v is in millions. Korean counts from 100 million up in 억 (docs/10).
  const mil = (v) => (!v ? '0' : state.lang === 'ko' && v >= 100 ? `${v / 100}억` : num(v.toLocaleString('vi-VN')) + L('tr', 'M', '백만'))
  const sampleNote = () => L('Số liệu, sản phẩm và lịch trên trang này là dữ liệu mẫu.', 'Figures, products and dates on this page are sample data.', '이 페이지의 수치, 제품, 일정은 모두 샘플 데이터입니다.')
  // The sample events all sit in December 2026 and "today" is the 22nd.
  const TODAY = new Date(2026, 11, 22)
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
  const daysIn = (y, m) => new Date(y, m + 1, 0).getDate()
  const weekdayOf = (d) => (d.getDay() + 6) % 7 // Monday = 0
  const dayLabel = (d) => L(`${d.getDate()}/${d.getMonth() + 1}`, d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), `${d.getMonth() + 1}월 ${d.getDate()}일`)

  const asked = new URLSearchParams(location.search).get('lang')
  if (i18n.cycle[asked]) state.lang = asked

  const SECTIONS = [
    { id: 'overview', icon: 'layers', vi: `Tổng quan ${VER}`, en: `Overview ${VER}`, ko: `개요 ${VER}` },
    { id: 'colors', icon: 'palette', vi: 'Màu & Brand Mới', en: 'Colors & Brand', ko: '색상 및 브랜드' },
    { id: 'marks', icon: 'grid', vi: 'Logo Các App', en: 'App Logos', ko: '앱 로고' },
    { id: 'type', icon: 'type', vi: 'Chữ, Nhịp & Grid', en: 'Type & Grid', ko: '타이포 · 그리드' },
    { id: 'shell', icon: 'layout', vi: 'Header & App Shell', en: 'Header & Shell', ko: '헤더 및 앱 셸' },
    { id: 'panels', icon: 'gauge', vi: 'Panel Số Liệu & KPI', en: 'Data Panels & KPI', ko: '데이터 패널 · KPI' },
    { id: 'charts', icon: 'chart', vi: 'Biểu Đồ & Trực Quan', en: 'Charts & Data Viz', ko: '차트 및 시각화' },
    { id: 'calendar', icon: 'calendar', vi: 'Lịch (5 Chế Độ Xem)', en: 'Calendar (5 Views)', ko: '캘린더 (5개 뷰)' },
    { id: 'components', icon: 'box', vi: 'Thành Phần & Form', en: 'Components & Forms', ko: '컴포넌트 · 폼' },
    { id: 'agent', icon: 'mascot', vi: 'AI Agent & Mascot', en: 'AI Agent & Mascot', ko: 'AI Agent · 마스코트' },
    { id: 'i18n', icon: 'globe', vi: 'i18n, A11y & CLI', en: 'i18n, A11y & CLI', ko: '다국어 · CLI' },
  ]

  const $ = (id) => document.getElementById(id)

  // Auto-hide scrollbar (900ms capture+passive)
  const scrollTimers = new WeakMap()
  window.addEventListener('scroll', (e) => {
    const t = e.target === document || e.target === window ? document.documentElement : e.target
    if (!t || !t.classList) return
    t.classList.add('is-scrolling')
    clearTimeout(scrollTimers.get(t))
    scrollTimers.set(t, setTimeout(() => t.classList.remove('is-scrolling'), 900))
  }, { capture: true, passive: true })

  function toast(msg, kind = 'info') {
    clearTimeout(state.toastTimer)
    const slot = $('scToastSlot')
    const err = kind === 'error'
    slot.innerHTML = `<div class="ds-toast${err ? ' is-error' : ''}" role="${err ? 'alert' : 'status'}">${ico(err ? 'alertCircle' : 'check', 16)}<span>${esc(msg)}</span>${err ? `<button type="button" class="ds-toast-close" aria-label="Close">${ico('x', 14)}</button>` : ''}</div>`
    slot.querySelector('.ds-toast-close')?.addEventListener('click', () => { slot.innerHTML = '' })
    state.toastTimer = setTimeout(() => { slot.innerHTML = '' }, err ? 6000 : 4000)
  }

  function copyText(text, label) {
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast(L(`Đã sao chép ${label}`, `Copied ${label}`, `${label} 복사됨`))).catch(() => toast(label))
    else toast(label)
  }

  function applyCustomPreview() {
    const root = document.documentElement
    const keys = ['accent', 'accent-deep', 'accent-soft', 'accent-line', 'action-bg', 'action-fg', 'action-hover']
    if (!state.customApplied) { keys.forEach((k) => root.style.removeProperty('--ds-' + k)); return }
    const pal = genCustomBrand(state.customHex)[state.theme]
    for (const [k, v] of Object.entries(pal)) root.style.setProperty('--ds-' + k, v)
  }

  function syncChrome() {
    const root = document.documentElement
    root.lang = state.lang
    root.dataset.theme = state.theme
    root.dataset.brand = state.brand
    applyCustomPreview()

    const sec = SECTIONS.find((s) => s.id === state.section) || SECTIONS[0]
    const secName = sec[state.lang]
    const brandObj = tokens.brands[state.brand]
    document.title = `${secName} · SynergyOne Studio Design System ${VER}`

    $('scApp').classList.toggle('is-collapsed', state.collapsed)
    $('scApp').classList.toggle('is-drawer-open', state.drawerOpen)
    $('scLogo').src = './' + brandObj.logo
    $('scFoldLogo').src = './' + brandObj.logo
    $('scMenuBtn').innerHTML = ico('menu', 17)
    $('scMenuBtn').setAttribute('aria-expanded', String(state.drawerOpen))
    $('scFoldBtn').querySelector('.ds-fold-icon').innerHTML = ico('panelLeft', 17)
    $('scFoldBtn').setAttribute('aria-expanded', String(!state.collapsed))
    $('scFinderChip').textContent = secName
    $('scFinderIcon').innerHTML = ico('search', 16)
    $('scFinderGo').innerHTML = ico('arrowUp', 18)
    $('scLangBtn').textContent = i18n.languageNames[state.lang].code
    const name = (id, key) => { $(id).title = i18n.strings[key][state.lang]; $(id).setAttribute('aria-label', $(id).title) }
    name('scMenuBtn', 'header.openMenu')
    name('scFoldBtn', state.collapsed ? 'header.expandSidebar' : 'header.collapseSidebar')
    name('scLangBtn', 'header.langButtonTitle')
    name('scThemeBtn', state.theme === 'dark' ? 'header.switchToLight' : 'header.switchToDark')
    $('scFinder').setAttribute('aria-label', i18n.strings['header.search'][state.lang])
    $('scFinderPh').textContent = L('Tìm quy tắc header, biểu đồ, lịch, token…', 'Search header, chart, calendar, token rules…', '헤더, 차트, 캘린더, 토큰 규칙 검색…')
    $('scBrandSeg').setAttribute('aria-label', L('Chọn app xem thử', 'Choose an app to preview', '미리 볼 앱 선택'))
    $('scSidebar').setAttribute('aria-label', L('Mục lục Design System', 'Design System contents', 'Design System 목차'))
    $('scNavSystem').setAttribute('aria-label', L('Công cụ tham chiếu', 'Reference tools', '참고 도구'))
    $('scThemeBtn').innerHTML = ico(state.theme === 'dark' ? 'sun' : 'moon', 15)
    $('scFootSample').textContent = L('Dữ liệu mẫu', 'Sample data', '샘플 데이터')
    $('scFootBrand').textContent = state.customApplied
      ? `Custom (${state.customKey} · ${hexHsl(state.customHex).h}°)`
      : `${brandObj.badge} · ${brandObj.hueDeg}°`

    document.querySelectorAll('[data-sc-brand]').forEach((b) => {
      b.setAttribute('aria-pressed', String(!state.customApplied && b.dataset.scBrand === state.brand))
    })

    $('scNavScroll').innerHTML = `<div class="ds-nav-group">
      <span class="ds-nav-cap">Studio ${VER}</span>
      ${SECTIONS.map((s) => `<button type="button" class="ds-nav-item" data-sc-sec="${s.id}" ${state.section === s.id ? 'aria-current="page"' : ''} title="${esc(s[state.lang])}">
        ${s.icon === 'mascot' ? '<img class="ds-nav-mascot" src="./assets/mascot/mr-one.png" alt="" />' : ico(s.icon, 17)}
        <span class="ds-nav-label">${esc(s[state.lang])}</span>
      </button>`).join('')}
    </div>`

    $('scNavSystem').innerHTML = `<div class="ds-nav-group">
      <span class="ds-nav-cap">${esc(L('Mở trực tiếp', 'Quick launch', '바로가기'))}</span>
      <a class="ds-nav-item" href="./starter/index.html?lang=${state.lang}" target="_blank" rel="noopener">
        ${ico('layout', 17)}<span class="ds-nav-label">Starter App</span><span class="ds-nav-ext">${ico('external', 13)}</span>
      </a>
    </div>`

    $('scNavScroll').querySelectorAll('[data-sc-sec]').forEach((b) => {
      b.addEventListener('click', () => { state.section = b.dataset.scSec; state.drawerOpen = false; render() })
    })
  }

  // ==================== SECTION RENDERERS ====================
  function renderOverview(stage) {
    const gave = {
      pro: L('Chuẩn cho AI Agent, Lịch, Control Center', 'Reference for AI Agent, Calendar, Control Center', 'AI Agent·캘린더·제어 센터의 기준'),
      hq: L('Chuẩn cho sidebar thu gọn, KPI, nhãn thương hiệu', 'Reference for folded sidebar, KPI, brand badges', '접힌 사이드바·KPI·브랜드 배지의 기준'),
      adsos: L('Chuẩn cho header, tìm kiếm, thông báo, bộ lọc', 'Reference for header, search, notifications, filters', '헤더·검색·알림·필터의 기준'),
      crm: L('Chuẩn cho độ tương phản màu, hướng dẫn trong app', 'Reference for color contrast, in-app manual', '색 대비 검증·앱 가이드의 기준'),
    }
    const pillars = [
      [L('1. Header & 4 Công cụ cố định', '1. Header & 4 fixed tools', '1. 헤더와 고정 도구 4개'), L('4 bậc cao 76/68/65/59px, bảng cấm đặt lên Header & Live Simulator', '4 height steps (76/68/65/59px), what must stay out of the header, and a live simulator', '높이 4단계(76/68/65/59px), 헤더 배치 금지 목록, 라이브 시뮬레이터')],
      [L('2. Panel số liệu & 11.5cqi', '2. Data panels & 11.5cqi', '2. 데이터 패널과 11.5cqi'), L('KPI Bento, Delta thuận/nghịch, cấm dùng 0 thay —, chống cắt số VND tỷ', 'KPI bento, normal and reverse deltas, never 0 in place of —, long VND amounts never cut off', 'KPI 벤토, 정방향·역방향 증감, 없는 데이터는 0 대신 ‘—’ 표시, 긴 VND 금액 잘림 방지')],
      [L('3. Hệ thống 6 Biểu đồ chuẩn', '3. Six standard charts', '3. 표준 차트 6종'), L('Line/Area + kỳ trước nét đứt, Cột chồng, Donut, Thanh ngang Benchmark, Delta A/B, Heatmap', 'Line/area with a dashed prior period, stacked columns, donut, ranked bars with benchmark, A/B delta, heatmap', '선·영역(이전 기간은 점선), 누적 막대, 도넛, 벤치마크 가로 막대, A/B 증감, 히트맵')],
      [L('4. Hệ thống Lịch 5 Chế độ', '4. Calendar with 5 views', '4. 캘린더 보기 5가지'), L('Ngày / Tuần (74px/h + Now line) · Tháng (dải nhiều ngày) · Quý · Năm (5 bậc mật độ) + List/Board', 'Day / Week (74px/h + now line) · Month (multi-day bars) · Quarter · Year (5 density levels) + List/Board', '일 / 주(74px/h + 현재 시각 선) · 월(여러 날에 걸친 일정) · 분기 · 년(밀도 5단계) + 목록/보드')],
      [L('5. Thành phần & Chrome 152', '5. Components & Chrome 152', '5. 컴포넌트와 Chrome 152'), L('Đã vá ::picker-icon 2 mũi tên select, Drawer trượt phải, Bảng dính cột + tfoot + Bulk Bar', 'Double select arrow fixed (::picker-icon), right slide-over drawer, sticky table columns + tfoot + bulk bar', 'select 화살표 중복 수정(::picker-icon), 오른쪽 슬라이드 드로어, 열 고정 표 + tfoot + 일괄 작업 바')],
      [L('6. AI Agent & Kiểm định tự động', '6. AI Agent & automated checks', '6. AI Agent와 자동 검증'), L('Một tên duy nhất AI Agent, Escape 7 lớp, check-brand.mjs + scaffold.mjs + audit-app.mjs', 'One name everywhere: AI Agent, 7-layer Escape, check-brand.mjs + scaffold.mjs + audit-app.mjs', '이름은 AI Agent로 통일, Escape 7단계, check-brand.mjs + scaffold.mjs + audit-app.mjs')],
    ]
    const ratios = ['light', 'dark'].flatMap((m) => {
      const base = { ...tokens.neutrals[m], ...tokens.status[m] }, cat = tokens.categorical[m]
      return [
        ...Object.values(tokens.brands).flatMap((b) => { const c = { ...base, ...b[m] }; return tokens.contrastPairs.map(([fg, bg]) => ratio(c[fg], c[bg])) }),
        ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap((i) => [ratio(cat[`cat-${i}`], cat[`cat-${i}-bg`]), ratio(cat[`cat-${i}`], base.paper)]),
      ]
    })
    stage.innerHTML = `
      <div class="ds-page-head">
        <div>
          <h1>SynergyOne Studio Design System ${VER}</h1>
          <p style="margin-top:4px">${esc(L('Bộ quy chuẩn toàn diện chốt từ 4 app ProOS, HQ, AdsOS và CRM: Header, Panel số liệu, 6 Biểu đồ, Lịch 5 chế độ, Thành phần, AI Agent và công cụ kiểm định tự động.', 'Complete zero-drift design system distilled from ProOS, HQ, AdsOS & CRM: Header, Data Panels, 6 Chart types, 5-View Calendar, Components, AI Agent & automated auditor.', 'ProOS, HQ, AdsOS, CRM 4개 앱에서 통합한 완전한 디자인 시스템입니다.'))}</p>
        </div>
        <div class="ds-cluster">
          <a class="ds-btn ds-btn--primary" href="./starter/index.html?lang=${state.lang}" target="_blank" rel="noopener">${esc(L('Mở Starter App mẫu', 'Open Starter App', '스타터 앱 열기'))}${ico('external', 14)}</a>
        </div>
      </div>

      <section class="ds-bento">
        <div class="ds-kpi"><span class="ds-kpi-name">${L('App nguồn đối chiếu', 'Source apps', '기준 앱')}</span><strong class="ds-kpi-value">4</strong><span class="ds-kpi-bottom">ProOS · HQ · AdsOS · CRM</span></div>
        <div class="ds-kpi"><span class="ds-kpi-name">${L('Kiểm định WCAG AA', 'WCAG AA check', 'WCAG AA 검증')}</span><strong class="ds-kpi-value">${ratios.filter((r) => r >= 4.5).length}/${ratios.length}</strong><span class="ds-kpi-bottom"><span class="ds-delta ds-delta--pos">${ico('arrowUpRight', 13)}Min ${Math.min(...ratios).toFixed(2)}:1</span></span></div>
        <div class="ds-kpi"><span class="ds-kpi-name">${L('Chương đặc tả & Biểu đồ', 'Spec chapters & charts', '명세 챕터와 차트')}</span><strong class="ds-kpi-value">11 · 6</strong><span class="ds-kpi-bottom">Header · Panels · Charts · Calendar</span></div>
        <div class="ds-kpi"><span class="ds-kpi-name">${L('Ngôn ngữ chuẩn', 'Standard languages', '표준 언어')}</span><strong class="ds-kpi-value">VI · EN · KO</strong><span class="ds-kpi-bottom">${L(`${Object.keys(i18n.strings).length} chuỗi chung`, `${Object.keys(i18n.strings).length} shared strings`, `공통 문구 ${Object.keys(i18n.strings).length}개`)}</span></div>
      </section>

      <div class="sc-grid-4">
        ${Object.entries(tokens.brands).map(([k, b]) => `
          <button type="button" class="ds-card" style="display:flex;flex-direction:column;text-align:left;border:1px solid ${state.brand === k && !state.customApplied ? 'var(--ds-accent)' : 'var(--ds-rule)'}" data-pick-brand="${k}">
            <div class="ds-cluster" style="margin-bottom:10px">
              <img src="./${b.logo}" alt="" style="width:28px;height:28px;object-fit:contain" />
              <div><strong>${esc(b.name)}</strong><div class="ds-meta">Hue ${b.hueDeg}° · ${esc(b.light.accent)}</div></div>
            </div>
            <div style="display:flex;gap:6px;margin-bottom:10px">
              <span style="flex:1;height:14px;border-radius:6px;background:${b.light.accent}"></span>
              <span style="flex:1;height:14px;border-radius:6px;background:${b.light['action-bg']}"></span>
              <span style="flex:1;height:14px;border-radius:6px;background:${b.dark.accent}"></span>
            </div>
            <div class="ds-meta">${esc(gave[k] ?? L('App mới, đã có logo và bộ màu', 'New app, logo and colours ready', '새 앱, 로고와 색상 준비됨'))}</div>
          </button>`).join('')}
      </div>

      <section class="ds-card">
        <div class="ds-card-head"><h2>${L(`6 Trụ cột quy chuẩn chốt cứng trong bản ${VER}`, `6 pillars locked in version ${VER}`, `${VER} 버전에서 확정한 6가지 기준`)}</h2></div>
        <div class="sc-grid-3">
          ${pillars.map(([t, d]) => `<div style="padding:12px;border-radius:12px;background:var(--ds-paper-soft)"><strong>${esc(t)}</strong><div class="ds-meta" style="margin-top:4px">${esc(d)}</div></div>`).join('')}
        </div>
      </section>`

    stage.querySelectorAll('[data-pick-brand]').forEach((b) => b.addEventListener('click', () => { state.brand = b.dataset.pickBrand; state.customApplied = false; render() }))
  }

  function renderColors(stage) {
    const mode = state.theme, brandObj = tokens.brands[state.brand]
    const merged = { ...tokens.neutrals[mode], ...tokens.status[mode], ...brandObj[mode] }
    const custom = genCustomBrand(state.customHex)
    const near = Object.entries(tokens.brands).find(([, b]) => { const d = Math.abs(b.hueDeg - custom.hueDeg); return Math.min(d, 360 - d) < 20 })
    const cssSnippet = `:root[data-brand='${state.customKey}'] {\n${Object.entries(custom.light).map(([k, v]) => `  --ds-${k}: ${v};`).join('\n')}\n}\n:root[data-brand='${state.customKey}'][data-theme='dark'] {\n${Object.entries(custom.dark).map(([k, v]) => `  --ds-${k}: ${v};`).join('\n')}\n}`
    const swatchKeys = ['desk', 'paper', 'paper-soft', 'paper-tint', 'ink', 'ink-2', 'ink-3', 'rule', 'accent', 'accent-deep', 'accent-soft', 'accent-line', 'action-bg', 'action-hover', 'positive', 'negative', 'warning', 'info']

    stage.innerHTML = `
      <div class="ds-page-head"><h1>${L('Hệ màu, Chuỗi biểu đồ & Bộ tạo Brand App Mới', 'Colors, chart series & brand generator for new apps', '색상, 차트 계열색, 새 앱 브랜드 색상 생성기')}</h1></div>

      <section class="ds-card">
        <div class="ds-card-head">
          <h2>${L('Tạo bảng màu WCAG AA cho App mới', 'Generate a WCAG AA palette for a new app', '새 앱용 WCAG AA 팔레트 만들기')}</h2>
          <div class="ds-cluster">
            <button type="button" class="ds-btn ${state.customApplied ? 'ds-btn--soft' : ''}" id="scToggleCustom">${state.customApplied ? L('Đang xem thử màu mới', 'Previewing the new color', '새 색상 미리보기 중') : L('Áp thử lên trang này', 'Try it on this page', '이 페이지에 적용해 보기')}</button>
            <button type="button" class="ds-btn ds-btn--primary" id="scCopyBrandCss">${ico('copy', 14)}${L('Sao chép CSS', 'Copy CSS', 'CSS 복사')}</button>
          </div>
        </div>
        <div class="sc-brand-gen-row" style="margin-bottom:12px">
          <input id="scColorPick" class="sc-color-input" type="color" value="${esc(state.customHex)}" aria-label="Seed hex" />
          <input id="scHexInput" class="ds-input" style="width:120px" value="${esc(state.customHex)}" aria-label="Hex" />
          <input id="scKeyInput" class="ds-input" style="width:130px" value="${esc(state.customKey)}" aria-label="Brand key" />
          <div class="ds-cluster">
            ${tokens.reservedHuesForNewApps.map((h) => `<button type="button" class="ds-btn" style="min-height:30px;padding:0 10px" data-seed-hex="${h.exampleLight}"><span style="width:10px;height:10px;border-radius:50%;background:${h.exampleLight}"></span>${esc(h.name.split(' ')[0])}</button>`).join('')}
          </div>
        </div>
        ${near ? `<div class="ds-notice" style="margin-bottom:12px">${ico('alertCircle', 16)}<span>${L(`Sắc độ ${custom.hueDeg}° gần ${near[1].name} (${near[1].hueDeg}°). Nên cách ≥20°.`, `Hue ${custom.hueDeg}° is close to ${near[1].name} (${near[1].hueDeg}°). Keep at least 20° apart.`, `색상각 ${custom.hueDeg}°가 ${near[1].name}(${near[1].hueDeg}°)와 너무 가깝습니다. 20° 이상 간격을 두세요.`)}</span></div>` : `<div class="ds-notice ds-notice--positive" style="margin-bottom:12px">${ico('check', 16)}<span>${L(`Sắc độ ${custom.hueDeg}° tách biệt với ${Object.keys(tokens.brands).length} app trong bộ và đạt ≥4,5:1 trên cả 23 cặp Sáng & Tối.`, `Hue ${custom.hueDeg}° is distinct from the ${Object.keys(tokens.brands).length} apps in the set and reaches ≥4.5:1 on all 23 light and dark pairs.`, `색상각 ${custom.hueDeg}°는 등록된 앱 ${Object.keys(tokens.brands).length}개와 구분되며, 라이트·다크 23개 조합 모두 4.5:1 이상입니다.`)}</span></div>`}
        <pre class="sc-code">${esc(cssSnippet)}</pre>
      </section>

      <section class="ds-card">
        <div class="ds-card-head"><h2>${L(`Bảng 8 màu chuỗi Biểu đồ & Thang nhiệt 5 bậc Lịch (${mode})`, `8 chart series colors & 5-step calendar heat scale (${mode})`, `차트 계열색 8가지와 캘린더 히트맵 5단계 (${mode})`)}</h2></div>
        <div class="sc-swatch-grid" style="margin-bottom:14px">
          ${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const hex = tokens.categorical[mode]['cat-' + i]
            return `<button type="button" class="sc-swatch" data-copy-var="var(--ds-cat-${i})"><span class="sc-swatch-chip" style="background:${hex}"></span><span class="sc-swatch-meta"><strong>--ds-cat-${i}</strong><span>${hex}</span></span></button>`
          }).join('')}
          <button type="button" class="sc-swatch" data-copy-var="var(--ds-chart-compare)"><span class="sc-swatch-chip" style="background:${tokens.categorical[mode]['chart-compare']}"></span><span class="sc-swatch-meta"><strong>--ds-chart-compare</strong><span>${tokens.categorical[mode]['chart-compare']}</span></span></button>
        </div>
        <div class="ds-cluster">
          <span class="ds-meta">${L('Thang mật độ 5 bậc (Lịch Quý/Năm):', '5-step density scale (Quarter/Year calendar):', '밀도 5단계 (분기/년 캘린더):')}</span>
          ${[0, 1, 2, 3, 4].map((lvl) => `<span class="ds-mini-day ds-heat-${lvl}" style="width:42px;border:1px solid var(--ds-rule)">${lvl === 4 ? '4+' : lvl}</span>`).join('')}
        </div>
      </section>

      <section class="ds-card">
        <div class="ds-card-head"><h2>${L(`Token hệ thống (${brandObj.name} · ${mode})`, `System tokens (${brandObj.name} · ${mode})`, `시스템 토큰 (${brandObj.name} · ${mode})`)}</h2><span class="ds-meta">${L('Bấm để sao chép', 'Click to copy', '클릭하여 복사')}</span></div>
        <div class="sc-swatch-grid">
          ${swatchKeys.map((k) => `<button type="button" class="sc-swatch" data-copy-var="var(--ds-${k})"><span class="sc-swatch-chip" style="background:${merged[k]}"></span><span class="sc-swatch-meta"><strong>--ds-${k}</strong><span>${merged[k]}</span></span></button>`).join('')}
        </div>
      </section>

      <section class="ds-card">
        <div class="ds-card-head"><h2>${L('Ma trận 23 cặp tương phản WCAG 2.1 AA', 'WCAG 2.1 AA contrast matrix, 23 pairs', 'WCAG 2.1 AA 명도 대비 23개 조합')}</h2></div>
        <div class="ds-table-scroll">
          <table class="ds-table">
            <thead><tr><th>Foreground</th><th>Background</th><th class="is-num">Ratio (${mode})</th><th>WCAG</th></tr></thead>
            <tbody>
              ${tokens.contrastPairs.map(([fg, bg]) => {
                const r = ratio(merged[fg], merged[bg])
                return `<tr><td><code>--ds-${fg}</code> (${merged[fg]})</td><td><code>--ds-${bg}</code> (${merged[bg]})</td><td class="is-num"><strong>${r.toFixed(2)}:1</strong></td><td><span class="ds-badge ds-badge--${r >= 4.5 ? 'positive' : 'negative'}">${r >= 7 ? 'AAA' : 'AA Pass'}</span></td></tr>`
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>`

    $('scColorPick').addEventListener('input', (e) => { state.customHex = e.target.value; render() })
    $('scHexInput').addEventListener('change', (e) => { if (/^#[0-9a-f]{6}$/i.test(e.target.value.trim())) { state.customHex = e.target.value.trim(); render() } })
    $('scKeyInput').addEventListener('input', (e) => { state.customKey = e.target.value.replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'myapp' })
    $('scToggleCustom').addEventListener('click', () => { state.customApplied = !state.customApplied; render() })
    $('scCopyBrandCss').addEventListener('click', () => copyText(cssSnippet, 'Brand CSS'))
    stage.querySelectorAll('[data-seed-hex]').forEach((b) => b.addEventListener('click', () => { state.customHex = b.dataset.seedHex; state.customApplied = true; render() }))
    stage.querySelectorAll('[data-copy-var]').forEach((b) => b.addEventListener('click', () => copyText(b.dataset.copyVar, b.dataset.copyVar)))
  }

  // Shows every app mark on its own light and dark paper, whatever theme the page is in
  function renderMarks(stage) {
    const brands = Object.values(tokens.brands)
    const appName = (b) => esc(b.name.replace('SynergyOne ', ''))
    const colors = (b, m) => ({ ...tokens.neutrals[m], ...b[m] })
    const img = (src, px) => `<img src="./${src}" alt="" style="width:${px}px;height:${px}px;object-fit:contain;flex:none" />`
    const pair = (b, inner) => `<div class="sc-mark-pair">${['light', 'dark'].map((m) => { const c = colors(b, m); return `<div class="sc-mark-pane" style="background:${c.paper};color:${c.ink}">${inner(c)}</div>` }).join('')}</div>`
    const lockup = (b, src, c) => `<span class="ds-wordmark" style="padding:0"><img class="ds-wordmark-logo" src="./${src}" alt="" /><span class="ds-wordmark-name" style="color:${c.ink}">SynergyOne</span><span class="ds-app-badge" style="background:${c['accent-soft']};color:${c['accent-deep']}">${esc(b.badge)}</span></span>`
    const file = (src) => `<a class="ds-link" href="./${src}" target="_blank" rel="noopener">${src.split('/').pop()}</a>`
    const notes = {
      'hros-026.svg': [L('026 · Ổ khóa vươn vai', '026 · Stretching padlock', '026 · 기지개 켜는 자물쇠'), L('Rõ ở mọi cỡ, kể cả 16 px.', 'Clear at every size, even 16 px.', '모든 크기에서 선명합니다(16px 포함).')],
      'hros-062.svg': [L('062 · Gấu đắp lịch ngủ phép', '062 · Bear napping under a calendar', '062 · 달력을 이불 삼아 자는 곰'), L('Vui và dễ nhớ. Dưới 20 px các ô lịch nhòe vào nhau.', 'Fun and easy to remember. Below 20 px the calendar cells blur together.', '재미있고 기억에 남습니다. 20px 미만에서는 달력 칸이 뭉개져 보입니다.')],
    }

    stage.innerHTML = `
      <div class="ds-page-head">
        <div>
          <h1>${L('Logo các app', 'App logos', '앱 로고')}</h1>
          <p style="margin-top:4px">${L('Cập nhật ngày 24/12/2026. Mỗi app dùng một file cho cả nền sáng và nền tối.', 'Updated December 24, 2026. Each app uses one file for both light and dark backgrounds.', '2026년 12월 24일 업데이트. 앱마다 파일 하나를 밝은 배경과 어두운 배경에 모두 사용합니다.')}</p>
        </div>
      </div>

      <div class="sc-grid-4">
        ${brands.map((b) => `
          <section class="ds-card">
            ${pair(b, () => img(b.logo, 64))}
            <div class="ds-cluster" style="justify-content:space-between;margin-top:12px">
              <strong>${appName(b)}</strong>${b.logoOptions ? '<span class="ds-badge ds-badge--warning">' + L('Chờ chọn', 'Choice pending', '선택 대기') + '</span>' : ''}
            </div>
            <div class="ds-cluster" style="justify-content:space-between;margin-top:4px">
              <span class="ds-meta">${b.hueDeg}° · ${esc(b.light.accent)}</span>${file(b.logo)}
            </div>
          </section>`).join('')}
      </div>

      ${brands.filter((b) => b.logoOptions).map((b) => `
        <section class="ds-card">
          <div class="ds-card-head"><h2>${L(`${appName(b)} còn chọn giữa ${b.logoOptions.length} logo`, `${appName(b)}: choosing between ${b.logoOptions.length} logos`, `${appName(b)} 로고, 후보 ${b.logoOptions.length}개 중 선택 예정`)}</h2><span class="ds-meta">${L(`Trong lúc chờ, các trang hiện ${b.logo.split('/').pop()}`, `Until then, pages show ${b.logo.split('/').pop()}`, `결정 전까지 페이지에는 ${b.logo.split('/').pop()} 파일을 표시합니다`)}</span></div>
          <div class="sc-grid-2">
            ${b.logoOptions.map((src) => { const [title, note] = notes[src.split('/').pop()] ?? [src.split('/').pop(), '']; return `
              <div>
                ${pair(b, () => img(src, 112))}
                ${pair(b, (c) => lockup(b, src, c))}
                ${pair(b, () => [16, 20, 25, 31, 48].map((px) => img(src, px)).join(''))}
                <div class="ds-cluster" style="justify-content:space-between;margin-top:10px"><strong>${esc(title)}</strong>${file(src)}</div>
                <div class="ds-meta" style="margin-top:2px">${esc(note)}</div>
              </div>` }).join('')}
          </div>
        </section>`).join('')}

      <section class="ds-card">
        <div class="ds-card-head"><h2>${L('Cỡ thật trong app', 'Actual sizes in the app', '앱에서 쓰는 실제 크기')}</h2></div>
        <div class="ds-table-scroll">
          <table class="ds-table">
            <thead><tr><th>App</th><th>${L('Cạnh tên app, 28 px', 'Next to the app name, 28 px', '앱 이름 옆, 28px')}</th><th>${L('Thanh bên thu gọn, 31 px', 'Collapsed sidebar, 31 px', '접힌 사이드바, 31px')}</th><th>${L('Màn nhỏ, 25 px', 'Small screens, 25 px', '작은 화면, 25px')}</th><th>${L('Tab trình duyệt, 16 px', 'Browser tab, 16 px', '브라우저 탭, 16px')}</th></tr></thead>
            <tbody>
              ${brands.map((b) => `<tr><td><strong>${appName(b)}</strong></td><td>${pair(b, (c) => lockup(b, b.logo, c))}</td><td>${img(b.logo, 31)}</td><td>${img(b.logo, 25)}</td><td>${img(b.logo, 16)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <div class="sc-grid-2">
        <div class="sc-rule-do">${L('<strong>Nên</strong>Lấy nguyên file trong <code>assets/marks/apps</code> và giữ đúng tỉ lệ. Logo mới vẽ bằng mảng màu phẳng, không mask, clip hay id, để nhúng ở đâu cũng không vỡ hình.', '<strong>Do</strong>Use the files in <code>assets/marks/apps</code> as they are and keep the proportions. New logos are drawn with flat shapes only, with no mask, clip or id, so they never break wherever they are embedded.', '<strong>권장</strong><code>assets/marks/apps</code>의 파일을 그대로 쓰고 비율을 유지합니다. 새 로고는 평면 도형으로만 그리며, mask, clip, id를 쓰지 않아 어디에 넣어도 깨지지 않습니다.')}</div>
        <div class="sc-rule-dont">${L('<strong>Không</strong>Đổi màu, xoay, thêm bóng, viền hoặc nền. Không dùng <code>filter: invert()</code> cho giao diện tối.', "<strong>Don't</strong>Recolor, rotate, add shadows, outlines or backgrounds, or use <code>filter: invert()</code> for dark mode.", '<strong>금지</strong>색을 바꾸거나 회전하지 않고, 그림자·테두리·배경을 더하지 않습니다. 다크 모드에 <code>filter: invert()</code>를 쓰지 않습니다.')}</div>
      </div>`
  }

  function renderType(stage) {
    stage.innerHTML = `
      <div class="ds-page-head"><h1>${L('Kiểu chữ, Nhịp khoảng đệm, Bo góc & Breakpoint', 'Typography, spacing, radius & breakpoints', '타이포그래피, 간격, 모서리 반경, 브레이크포인트')}</h1></div>
      <section class="ds-card">
        <div class="ds-card-head"><h2>${L('Thang chữ chuẩn (Inter Variable + Hangul Fallback)', 'Type scale (Inter Variable + Hangul fallback)', '글자 크기 체계 (Inter Variable + 한글 대체 글꼴)')}</h2><span class="ds-meta">Base 13px / 1.48 · tabular-nums</span></div>
        <div class="sc-specimen-row"><span class="ds-h1--period">${L('Tháng 12 2026 / 2026년 12월', 'December 2026 / 2026년 12월', '2026년 12월 / December 2026')}</span><span class="ds-meta">Period H1 · clamp(25px, 2.2vw, 36px) · 540</span></div>
        <div class="sc-specimen-row"><span class="ds-h1">${L('Việc cần xử lý', 'Action items', '처리할 작업')}</span><span class="ds-meta">Page H1 · clamp(25px, 2.2vw, 32px) · 550</span></div>
        <div class="sc-specimen-row"><span class="ds-kpi-value">${num('18.450.920.000 ₫')}</span><span class="ds-meta">KPI Number · clamp(21px, 1.85vw, 30px) / 11.5cqi · 566</span></div>
        <div class="sc-specimen-row"><span style="font-size:16px;font-weight:580">${L('Tiêu đề hộp thoại & Drawer', 'Dialog & drawer title', '대화상자와 드로어 제목')}</span><span class="ds-meta">Dialog H2 · 16px · 580</span></div>
        <div class="sc-specimen-row"><span class="ds-h2">${L('Tiêu đề nhóm (SectionHeader)', 'Group title (SectionHeader)', '그룹 제목 (SectionHeader)')}</span><span class="ds-meta">Section H2 · 15px · 580</span></div>
        <div class="sc-specimen-row"><span class="ds-h3">${L('Tiêu đề khối công cụ', 'Tool block title', '도구 블록 제목')}</span><span class="ds-meta">Tool H3 · 13.5px · 580</span></div>
        <div class="sc-specimen-row"><span style="font-size:13px;font-weight:480">${L('Mục điều hướng sidebar & văn bản chính', 'Sidebar navigation items & body text', '사이드바 메뉴와 본문')}</span><span class="ds-meta">Nav / Body · 13px · 480 / 400</span></div>
        <div class="sc-specimen-row"><span style="font-size:12px;font-weight:490">${L('Nhãn nút, ô chọn, ô nhập, hàng bảng', 'Button labels, selects, inputs, table rows', '버튼 이름, 선택 상자, 입력란, 표의 행')}</span><span class="ds-meta">Control · 12px · 490</span></div>
        <div class="sc-specimen-row"><span class="ds-meta">${L('Caption nhóm, chân trang, tiêu đề cột th, chú thích', 'Group captions, footer, th column headers, notes', '그룹 캡션, 푸터, 표 머리글(th), 주석')}</span><span class="ds-meta">Meta · 11.5px · 460 / 510</span></div>
      </section>
      <div class="sc-grid-2">
        <section class="ds-card">
          <div class="ds-card-head"><h2>${L('Thang khoảng đệm (bội 4px) & Z-index', 'Spacing scale (multiples of 4px) & z-index', '간격 단계(4px 배수)와 z-index')}</h2></div>
          ${tokens.spacing.scalePx.map((px, i) => `<div style="display:grid;grid-template-columns:102px 42px 1fr;align-items:center;gap:10px;padding:4px 0"><code>--ds-space-${i + 1}</code><span class="ds-meta">${px}px</span><div class="sc-space-bar" style="width:${Math.min(100, px * 1.5)}%"></div></div>`).join('')}
          <div class="ds-cluster" style="margin-top:14px">${Object.entries(tokens.zIndex).map(([k, v]) => `<span class="ds-badge">z-${k}: ${v}</span>`).join('')}</div>
        </section>
        <section class="ds-card">
          <div class="ds-card-head"><h2>${L('Thang bo góc khóa chuẩn', 'Fixed radius scale', '확정된 모서리 반경')}</h2></div>
          <div style="display:grid;gap:7px">
            ${Object.entries(tokens.radius).map(([k, v]) => `<div class="sc-radius-box" style="border-radius:${Math.min(v, 28)}px"><code>--ds-radius-${k}</code><strong>${v}px</strong></div>`).join('')}
          </div>
        </section>
      </div>`
  }

  function renderShell(stage) {
    const presets = {
      '1440': { label: '1440×900 (Desktop)', w: '100%', h: 76, pad: 22, gap: 23, toolsGap: 10, finderH: 45, showMenu: false, showWordmark: true, showBadge: true, showFold: true, compactFinder: false, compactAgent: false, note: L('Đầy đủ 3 vùng: Brand 208px · Finder 45px (chip + placeholder + ⌘K + arrow) · 4 công cụ 34px · AI Agent dạng viên.', 'All 3 zones: Brand 208px · Finder 45px (chip + placeholder + ⌘K + arrow) · 4 tools at 34px · AI Agent as a pill.', '3개 영역 모두 표시: 브랜드 208px · 검색창 45px(칩 + 안내 문구 + ⌘K + 화살표) · 도구 4개 34px · AI Agent는 알약형.') },
      'short': { label: L('1440×800 (Màn thấp ≤850h)', '1440×800 (short screen ≤850h)', '1440×800 (낮은 화면 ≤850h)'), w: '100%', h: 68, pad: 22, gap: 23, toolsGap: 10, finderH: 45, showMenu: false, showWordmark: true, showBadge: true, showFold: true, compactFinder: false, compactAgent: false, note: L('Header hạ từ 76px xuống 68px để tăng chiều cao làm việc; giữ nguyên đầy đủ công cụ.', 'The header drops from 76px to 68px to give more working height. Every tool stays.', '작업 공간을 넓히기 위해 헤더를 76px에서 68px로 낮춥니다. 도구는 모두 그대로 유지합니다.') },
      '1000': { label: '1000px (Tablet ≤1000w)', w: '780px', h: 65, pad: 15, gap: 12, toolsGap: 6, finderH: 45, showMenu: true, showWordmark: false, showBadge: true, showFold: false, compactFinder: false, compactAgent: true, note: L('Header còn 65px · Hiện nút ☰ Mở menu, ẩn chữ SynergyOne & nút thu gọn · AI Agent thu về nút tròn 34px.', 'Header 65px · Shows the ☰ Open menu button, hides the SynergyOne wordmark & collapse button · AI Agent becomes a round 34px button.', '헤더 65px · ☰ 메뉴 열기 버튼 표시, SynergyOne 글자와 접기 버튼 숨김 · AI Agent는 34px 원형 버튼으로 축소.') },
      '760': { label: '760px (≤760w)', w: '560px', h: 65, pad: 12, gap: 7, toolsGap: 2, finderH: 36, showMenu: true, showWordmark: false, showBadge: false, showFold: false, compactFinder: true, compactAgent: true, note: L('Finder thu còn 36px (chỉ giữ Chip trang + Kính lúp) · Ẩn badge tên app · Popover Thông báo trải ngang cách 2 mép 12px.', 'Finder shrinks to 36px (page chip + magnifier only) · App badge hidden · Notifications popover spans the screen, 12px from each edge.', '검색창 36px(페이지 칩 + 돋보기만) · 앱 이름 배지 숨김 · 알림 팝오버는 양쪽 12px만 남기고 가로로 펼침.') },
      '390': { label: '390px (Mobile ≤555w)', w: '370px', h: 59, pad: 10, gap: 5, toolsGap: 2, finderH: 36, showMenu: true, showWordmark: false, showBadge: false, showFold: false, compactFinder: true, compactAgent: true, note: L('Header 59px · Lề ngang 10px · Logo 25px · Vẫn giữ đủ 4 công cụ 34px (Thông báo, VI, Theme, AI Agent tròn).', 'Header 59px · Side padding 10px · Logo 25px · All 4 tools stay at 34px (notifications, language, theme, round AI Agent).', '헤더 59px · 좌우 여백 10px · 로고 25px · 도구 4개는 34px 그대로 유지(알림, 언어, 테마, 원형 AI Agent).') },
    }
    const presetOrder = ['1440', 'short', '1000', '760', '390']
    const sim = presets[state.simMode] || presets['1440']
    const brandObj = tokens.brands[state.brand]

    stage.innerHTML = `
      <div class="ds-page-head">
        <h1>${L('Quy Tắc Header, Sidebar & App Shell', 'Header, sidebar & app shell rules', '헤더, 사이드바, 앱 셸 규칙')}</h1>
        <a class="ds-btn ds-btn--primary" href="./starter/index.html?lang=${state.lang}" target="_blank" rel="noopener">${L('Mở khung chạy thật', 'Open the live shell', '실제 화면 열기')}${ico('external', 14)}</a>
      </div>

      <section class="ds-card">
        <div class="ds-card-head">
          <h2>${L('Mô phỏng trực quan Header theo 5 mốc Breakpoint', 'Header at 5 breakpoints, simulated', '브레이크포인트 5단계별 헤더 시뮬레이션')}</h2>
          <div class="ds-seg" role="group" aria-label="Header breakpoint simulator">
            ${presetOrder.map((k) => `<button type="button" class="ds-seg-btn" data-sim="${k}" aria-pressed="${state.simMode === k}">${esc(presets[k].label.split(' ')[0])}</button>`).join('')}
          </div>
        </div>
        <div class="sc-sim-frame">
          <div class="sc-sim-bar" style="width:${sim.w};${sim.showFold ? 'min-width:700px' : 'max-width:100%'};height:${sim.h}px;padding-inline:${sim.pad}px;gap:${sim.gap}px">
            <div style="display:flex;align-items:center;gap:5px;flex:none;${sim.showFold ? 'width:208px;justify-content:space-between' : ''}">
              ${sim.showMenu ? `<span class="ds-tool-btn" style="width:30px">${ico('menu', 17)}</span>` : ''}
              <span style="display:inline-flex;align-items:center;gap:5px">
                <img src="./${brandObj.logo}" alt="" style="width:${sim.h === 59 ? 25 : 28}px;height:${sim.h === 59 ? 25 : 28}px;object-fit:contain" />
                ${sim.showWordmark ? '<strong style="font-size:16px;letter-spacing:-0.05em">SynergyOne</strong>' : ''}
                ${sim.showBadge ? `<span class="ds-app-badge">${esc(brandObj.badge)}</span>` : ''}
              </span>
              ${sim.showFold ? `<span class="ds-fold-btn">${ico('panelLeft', 16)}</span>` : ''}
            </div>

            <div class="ds-finder" style="height:${sim.finderH}px;padding:${sim.compactFinder ? '4px 10px 4px 4px' : '6px'};gap:${sim.compactFinder ? 5 : 12}px;justify-content:${sim.compactFinder ? 'space-between' : 'flex-start'}">
              <span class="ds-finder-chip" style="${sim.compactFinder ? 'height:auto;padding:4px 10px;font-size:11.5px' : ''}">${L('Tổng quan', 'Overview', '개요')}</span>
              <span class="ds-finder-icon">${ico('search', 16)}</span>
              ${!sim.compactFinder ? '<span class="ds-finder-placeholder">' + L('Tìm chiến dịch, SKU, hồ sơ…', 'Search campaigns, SKUs, records…', '캠페인, SKU, 기록 검색…') + '</span><kbd class="ds-finder-kbd">⌘ K</kbd><span class="ds-finder-go">' + ico('arrowUp', 18) + '</span>' : ''}
            </div>

            <div style="display:flex;align-items:center;gap:${sim.toolsGap}px;flex:none">
              <span class="ds-tool-btn">${ico('bell', 15)}<span class="ds-bell-dot"></span></span>
              <span class="ds-tool-btn ds-lang-btn">VI</span>
              <span class="ds-tool-btn">${ico(state.theme === 'dark' ? 'sun' : 'moon', 15)}</span>
              <span class="ds-agent-btn" style="${sim.compactAgent ? 'width:34px;padding:0;justify-content:center' : ''}"><img class="ds-mascot" src="./assets/mascot/mr-one.png" alt="" />${!sim.compactAgent ? '<span>AI Agent</span>' : ''}</span>
            </div>
          </div>
        </div>
        <div class="ds-cluster" style="margin-top:12px">
          <span class="ds-badge ds-badge--accent">Header: ${sim.h}px</span>
          <span class="ds-badge">Pad: ${sim.pad}px</span>
          <span class="ds-badge">Gap: ${sim.gap}px</span>
          <span class="ds-badge">Tools Gap: ${sim.toolsGap}px</span>
          <span class="ds-badge">Finder: ${sim.finderH}px</span>
        </div>
        <p style="margin-top:8px;font-size:12px">${esc(sim.note)}</p>
      </section>

      <section class="ds-card">
        <div class="ds-card-head"><h2>${L('Những thứ BỊ CẤM đặt lên Header & Vị trí chuẩn', 'What must NOT sit in the header, and where it goes', '헤더에 두면 안 되는 항목과 올바른 위치')}</h2></div>
        <div class="ds-table-scroll">
          <table class="ds-table">
            <thead><tr><th>${L('Thành phần CẤM đặt trên Header', 'Not allowed in the header', '헤더 배치 금지 항목')}</th><th>${L(`Vị trí chuẩn bắt buộc ở Studio ${VER}`, `Required place in Studio ${VER}`, `Studio ${VER} 지정 위치`)}</th></tr></thead>
            <tbody>
              <tr><td><strong>${L('Nút Dữ liệu mẫu / Không gian dữ liệu / Chọn tài khoản demo', 'Sample data / data space / demo account buttons', '샘플 데이터 / 데이터 공간 / 데모 계정 선택 버튼')}</strong></td><td>${L('Nút bấm bên trái <strong>Footer</strong> + dòng tương ứng trong <strong>Cài đặt cá nhân</strong>', 'Button on the left of the <strong>footer</strong> + matching row in <strong>User settings</strong>', '<strong>푸터</strong> 왼쪽 버튼 + <strong>사용자 설정</strong>의 해당 항목')}</td></tr>
              <tr><td><strong>${L('Đồng hồ demo / Giả lập thời gian', 'Demo clock / time simulation', '데모 시계 / 시간 시뮬레이션')}</strong></td><td>${L('Nút bấm bên phải <strong>Footer</strong> + dòng trong <strong>Cài đặt cá nhân</strong>', 'Button on the right of the <strong>footer</strong> + row in <strong>User settings</strong>', '<strong>푸터</strong> 오른쪽 버튼 + <strong>사용자 설정</strong> 항목')}</td></tr>
              <tr><td><strong>${L('Link Hướng dẫn / Sổ tay (Manual)', 'Guide / manual link', '가이드 / 매뉴얼 링크')}</strong></td><td>${L('Mục thứ 3 nhóm <strong>Hệ thống</strong> cuối Sidebar (<code>Control Center → AI Agent → Hướng dẫn</code>)', 'Third item of the <strong>System</strong> group at the bottom of the sidebar (<code>Control Center → AI Agent → Manual</code>)', '사이드바 하단 <strong>시스템</strong> 그룹의 세 번째 항목 (<code>제어 센터 → AI Agent → 가이드</code>)')}</td></tr>
              <tr><td><strong>${L('Avatar / Hồ sơ / Đổi vai trò', 'Avatar / profile / role switch', '아바타 / 프로필 / 역할 전환')}</strong></td><td>${L('Nút <strong>Hồ sơ</strong> ghim đáy Sidebar (mobile mở qua Drawer) + trang <strong>Cài đặt cá nhân</strong>', '<strong>Profile</strong> button pinned to the bottom of the sidebar (in the drawer on mobile) + the <strong>User settings</strong> page', '사이드바 하단에 고정된 <strong>프로필</strong> 버튼(모바일은 드로어 안) + <strong>사용자 설정</strong> 페이지')}</td></tr>
              <tr><td><strong>${L('Dropdown chọn ngôn ngữ', 'Language dropdown', '언어 선택 드롭다운')}</strong></td><td>${L('Header chỉ có nút xoay vòng 1 chạm <code>VI → EN → KO</code>; chọn trực tiếp ở <strong>Cài đặt cá nhân</strong>', 'The header only has a one-tap <code>VI → EN → KO</code> cycle button. Pick a language directly in <strong>User settings</strong>', '헤더에는 누를 때마다 바뀌는 <code>VI → EN → KO</code> 버튼만 두고, 직접 선택은 <strong>사용자 설정</strong>에서 합니다')}</td></tr>
              <tr><td><strong>${L('Nút tạo mới (<code>+ Tạo…</code>) & Bộ lọc trang', 'Create buttons (<code>+ New…</code>) & page filters', '새로 만들기 버튼(<code>+ 만들기…</code>)과 페이지 필터')}</strong></td><td>${L('Đặt tại <strong>Đầu trang</strong> (<code>.ds-page-head</code>) và <strong>Hàng lọc</strong> (<code>.ds-filter-bar</code>) trong <code>&lt;main&gt;</code>', 'At the <strong>top of the page</strong> (<code>.ds-page-head</code>) and in the <strong>filter bar</strong> (<code>.ds-filter-bar</code>) inside <code>&lt;main&gt;</code>', '<code>&lt;main&gt;</code> 안의 <strong>페이지 상단</strong>(<code>.ds-page-head</code>)과 <strong>필터 바</strong>(<code>.ds-filter-bar</code>)')}</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <div class="sc-grid-2">
        <section class="ds-card">
          <h2 style="margin-bottom:10px">${L('Sidebar 208 / 58px & Nhóm Hệ thống ghim đáy', 'Sidebar 208 / 58px & pinned System group', '사이드바 208 / 58px, 하단 고정 시스템 그룹')}</h2>
          <div class="ds-info-row"><span>${L('Bề rộng mở rộng / thu gọn', 'Expanded / collapsed width', '펼침 / 접힘 너비')}</span><strong>208px / 58px (≥1001px)</strong></div>
          <div class="ds-info-row"><span>${L('Rail 58px cụm thương hiệu', 'Brand area on the 58px rail', '58px 레일의 브랜드 영역')}</span><strong>Logo 31px · Hover/Focus → PanelLeft</strong></div>
          <div class="ds-info-row"><span>${L('Chiều cao mục mở rộng / rail', 'Item height, expanded / rail', '항목 높이, 펼침 / 레일')}</span><strong>clamp(32px, 3.6vh, 38px) / 34px</strong></div>
          <div class="ds-info-row"><span>${L('Chống tràn khi app có 15–25 trang', 'No overflow with 15–25 pages', '페이지가 15–25개여도 넘침 없음')}</span><strong>${L('Vùng giữa cuộn riêng · Hệ thống ghim đáy', 'Middle scrolls separately · System pinned at the bottom', '가운데만 따로 스크롤 · 시스템 그룹은 하단 고정')}</strong></div>
          <div class="ds-info-row"><span>${L('Bỏ đảo chiều HQ 801–1160px', "HQ's reversed 801–1160px behavior removed", 'HQ 801–1160px 구간의 반전 동작 제거')}</span><strong>${L('≤1000px Drawer · ≥1001px tôn trọng prefs', "≤1000px drawer · ≥1001px follows the user's setting", '≤1000px 드로어 · ≥1001px 사용자 설정을 따름')}</strong></div>
        </section>
        <section class="ds-card">
          <h2 style="margin-bottom:10px">${L('Chân trang 30px & Thanh cuộn ẩn', '30px footer & auto-hiding scrollbars', '30px 푸터와 자동 숨김 스크롤바')}</h2>
          <div class="ds-info-row"><span>${L('Bố cục Footer desktop', 'Desktop footer layout', '데스크톱 푸터 배치')}</span><strong>${L('1fr auto 1fr · cao 30px · chữ 11.5px', '1fr auto 1fr · 30px high · 11.5px text', '1fr auto 1fr · 높이 30px · 글자 11.5px')}</strong></div>
          <div class="ds-info-row"><span>${L('Bản quyền cột giữa', 'Copyright in the middle column', '가운데 열의 저작권 표시')}</span><strong>${L('Giữ nguyên tiếng Anh mọi ngôn ngữ', 'Stays in English in every language', '모든 언어에서 영어 그대로')}</strong></div>
          <div class="ds-info-row"><span>≤1000px / ≤640px</span><strong>${L('26px / 22px · luôn 1 hàng, ẩn phần phụ', '26px / 22px · always 1 row, extras hidden', '26px / 22px · 항상 한 줄, 부가 정보 숨김')}</strong></div>
          <div class="ds-info-row"><span>${L('Thanh cuộn toàn cục', 'All scrollbars', '모든 스크롤바')}</span><strong>${L('Trong suốt khi nghỉ · .is-scrolling 900ms', 'Transparent at rest · .is-scrolling 900ms', '멈추면 투명 · .is-scrolling 900ms')}</strong></div>
          <div class="ds-info-row"><span>${L('Dải cuộn ngang', 'Horizontal scroll strips', '가로 스크롤 영역')}</span><strong>scrollbar-width: none</strong></div>
        </section>
      </div>`

    stage.querySelectorAll('[data-sim]').forEach((b) => b.addEventListener('click', () => { state.simMode = b.dataset.sim; renderSection() }))
  }

  function renderPanels(stage) {
    stage.innerHTML = `
      <div class="ds-page-head"><div><h1>${L('Quy Tắc Panel Số Liệu, KPI Bento & So Sánh A/B', 'Data panel, KPI bento & A/B comparison rules', '데이터 패널, KPI 벤토, A/B 비교 규칙')}</h1><p style="margin-top:4px">${sampleNote()}</p></div></div>

      <section class="ds-card">
        <div class="ds-card-head">
          <h2>${L('Thử trực tiếp quy tắc <code>11.5cqi</code> chống cắt số VND tỷ trên KPI Bento', 'Try the <code>11.5cqi</code> rule that keeps long VND amounts from being cut off', '긴 VND 금액이 잘리지 않게 하는 <code>11.5cqi</code> 규칙 체험')}</h2>
          <div class="ds-cluster" style="min-width:240px">
            <span class="ds-meta">${L(`Độ rộng khung: <strong>${state.cqiWidth}%</strong>`, `Frame width: <strong>${state.cqiWidth}%</strong>`, `프레임 너비: <strong>${state.cqiWidth}%</strong>`)}</span>
            <input id="scCqiSlider" class="ds-range" style="width:140px" type="range" min="48" max="100" value="${state.cqiWidth}" aria-label="${L('Chiều rộng khung thử nghiệm', 'Test frame width', '테스트 프레임 너비')}" />
          </div>
        </div>
        <div class="sc-cqi-stage" style="width:${state.cqiWidth}%">
          <section class="ds-bento" style="border:1px solid var(--ds-rule)">
            <div class="ds-kpi ds-kpi--currency">
              <span class="ds-kpi-name">${L('Doanh thu thuần (có 11.5cqi)', 'Net revenue (with 11.5cqi)', '순매출 (11.5cqi 적용)')}</span>
              <strong class="ds-kpi-value">${num('18.450.920.000 ₫')}</strong>
              <div class="ds-kpi-bottom"><span class="ds-delta ds-delta--pos">${ico('arrowUpRight', 13)}${num('+14,8%')}</span><span>${L('so với kỳ trước', 'vs prior period', '이전 기간 대비')}</span></div>
            </div>
            <div class="ds-kpi ds-kpi--currency">
              <span class="ds-kpi-name">${L('Chi phí Ads (cực nghịch reverse)', 'Ad spend (reverse polarity)', '광고비 (역방향 reverse)')}</span>
              <strong class="ds-kpi-value">${num('2.140.500.000 ₫')}</strong>
              <div class="ds-kpi-bottom"><span class="ds-delta ds-delta--neg">${ico('arrowUpRight', 13)}${num('+8,1%')}</span><span>${L('tăng chi = đỏ', 'higher spend = red', '지출 증가 = 빨간색')}</span></div>
            </div>
            <div class="ds-kpi">
              <span class="ds-kpi-name">${L('ROAS toàn sàn', 'ROAS, all platforms', '전체 플랫폼 ROAS')}</span>
              <strong class="ds-kpi-value">${num('4,62×')}</strong>
              <div class="ds-kpi-bottom"><span class="ds-delta ds-delta--pos">${ico('arrowUpRight', 13)}${num('+0,4×')}</span><span>${L('so với kỳ trước', 'vs prior period', '이전 기간 대비')}</span></div>
            </div>
            <div class="ds-kpi">
              <span class="ds-kpi-name">${L('Kỳ chưa có dữ liệu', 'Period with no data yet', '데이터가 없는 기간')}</span>
              <strong class="ds-kpi-value">—</strong>
              <div class="ds-kpi-bottom"><span>${L('Chưa có mốc so sánh (cấm ghi 0)', 'No comparison baseline (never show 0)', '비교 기준 없음 (0 표시 금지)')}</span></div>
            </div>
          </section>
        </div>
      </section>

      <section class="ds-card">
        <div class="ds-card-head">
          <h2>${L('Interactive Filter KPI Bento (<code>aria-pressed</code> bấm để lọc · bấm lại để bỏ)', 'KPI bento as a filter (<code>aria-pressed</code>: click to filter · click again to clear)', '필터로 쓰는 KPI 벤토 (<code>aria-pressed</code>: 누르면 필터 · 다시 누르면 해제)')}</h2>
          <span class="ds-badge ds-badge--accent">${L(`Đang chọn: ${esc(state.panelBentoSel)}`, `Selected: ${esc(state.panelBentoSel)}`, `선택: ${esc(state.panelBentoSel)}`)}</span>
        </div>
        <div class="ds-bento ds-bento--interactive" style="border:1px solid var(--ds-rule)" role="group" aria-label="${L('Lọc trạng thái', 'Filter by status', '상태 필터')}">
          ${[['overdue', L('Quá hạn SLA', 'SLA overdue', 'SLA 기한 초과'), '3', L('Cần xử lý ngay', 'Needs action now', '즉시 처리 필요')], ['today', L('Đến hạn hôm nay', 'Due today', '오늘 마감'), '7', L('Trước 17:00', 'By 17:00', '17:00까지')], ['approval', L('Chờ duyệt', 'Pending approval', '승인 대기'), '12', L('Phiếu điều chỉnh', 'Adjustment requests', '조정 요청')], ['risk', L('Rủi ro KPI', 'KPIs at risk', 'KPI 위험'), '2', L('Dưới 80% mục tiêu', 'Below 80% of target', '목표의 80% 미만')]].map(([k, lbl, val, sub]) => `
            <button type="button" class="ds-kpi" data-pbento="${k}" aria-pressed="${state.panelBentoSel === k}">
              <span class="ds-kpi-name">${lbl}</span><strong class="ds-kpi-value">${val}</strong><span class="ds-kpi-bottom">${sub}</span>
            </button>`).join('')}
        </div>
      </section>

      <div class="sc-grid-2">
        <section class="ds-info-panel">
          <div class="ds-section-head">
            <h2>${L('InfoPanel &amp; SectionHeader (mẫu PRO / HQ)', 'InfoPanel &amp; SectionHeader (PRO / HQ pattern)', 'InfoPanel과 SectionHeader (PRO / HQ 방식)')}</h2>
            <span class="ds-section-meta">${L('Tháng 12 2026', 'December 2026', '2026년 12월')}</span>
            <div class="ds-section-action"><span class="ds-badge ds-badge--positive">${L('Khớp sổ', 'Reconciled', '장부 일치')}</span></div>
          </div>
          <div>
            <div class="ds-info-row"><span>${L('Mục tiêu doanh số (cha)', 'Sales target (parent)', '매출 목표 (상위)')}</span><strong>${num('20.000.000.000 ₫')}</strong></div>
            <div class="ds-info-row"><span>${L('Tổng thực đạt (tabular-nums)', 'Actual total (tabular-nums)', '실적 합계 (tabular-nums)')}</span><strong>${num('18.450.920.000 ₫')}</strong></div>
            <div class="ds-info-row"><span>${L('Tỷ lệ hoàn thành (mẫu số = mục tiêu cha)', 'Completion rate (denominator = parent target)', '달성률 (분모 = 상위 목표)')}</span><strong>${num('92,3%')}</strong></div>
            <div class="ds-info-row"><span>${L('Công thức', 'Formula', '계산식')}</span><strong>${L('Doanh thu thuần / Mục tiêu tháng', 'Net revenue / Monthly target', '순매출 / 월 목표')}</strong></div>
          </div>
        </section>

        <section class="ds-info-panel">
          <div class="ds-section-head">
            <h2>${L('Phân bổ tỷ trọng &amp; So sánh 2 kỳ A / B', 'Share breakdown &amp; A / B period comparison', '비중 배분과 A / B 기간 비교')}</h2>
            <span class="ds-section-meta">HQ · AdsOS</span>
          </div>
          <div class="ds-share-track">
            <div class="ds-share-bar">
              <div class="ds-share-seg" style="width:48%;background:var(--ds-cat-1)"><span class="ds-share-pill">BBIA 48%</span></div>
              <div class="ds-share-seg" style="width:33%;background:var(--ds-cat-2)"><span class="ds-share-pill">hince 33%</span></div>
              <div class="ds-share-seg" style="width:19%;background:var(--ds-cat-3)"><span class="ds-share-pill">19%</span></div>
            </div>
          </div>
          <div class="ds-compare-pair">
            <div class="ds-compare-box is-a">
              <span class="ds-meta">${L('Vế A · Tháng 11/2026 (--ds-cat-1)', 'Period A · Nov 2026 (--ds-cat-1)', '기간 A · 2026년 11월 (--ds-cat-1)')}</span>
              <strong style="font-size:18px;font-variant-numeric:tabular-nums">${num('16.072.000.000 ₫')}</strong>
              <span class="ds-meta">ROAS ${num('4,22×')}</span>
            </div>
            <div class="ds-compare-box is-b">
              <span class="ds-meta">${L('Vế B · Tháng 12/2026 (--ds-accent)', 'Period B · Dec 2026 (--ds-accent)', '기간 B · 2026년 12월 (--ds-accent)')}</span>
              <strong style="font-size:18px;font-variant-numeric:tabular-nums">${num('18.450.920.000 ₫')}</strong>
              <span class="ds-delta ds-delta--pos">${ico('arrowUpRight', 13)}${L('+14,8% (+2,38 Tỷ)', '+14.8% (+2.38B)', '+14.8% (+23.8억)')}</span>
            </div>
          </div>
        </section>
      </div>

      <div class="sc-grid-2">
        <div class="sc-rule-do">${L('<strong>NÊN LÀM (DO)</strong>Luôn bật <code>tabular-nums</code>, dùng <code>—</code> cho dữ liệu chưa có, gắn <code>.ds-kpi--currency</code> cho số tiền tỷ, và đảo cực tính <code>reverse</code> cho chi phí / lỗi / tỷ lệ hoàn.', '<strong>DO</strong>Always turn on <code>tabular-nums</code>, use <code>—</code> for missing data, add <code>.ds-kpi--currency</code> to billion-VND amounts, and use <code>reverse</code> for costs / errors / refund rate.', '<strong>권장 (DO)</strong><code>tabular-nums</code>를 항상 켜고, 없는 데이터는 <code>—</code>로 표시합니다. 10억 동 단위 금액에는 <code>.ds-kpi--currency</code>를 붙이고, 비용·오류·환불률에는 <code>reverse</code>를 씁니다.')}</div>
        <div class="sc-rule-dont">${L("<strong>CẤM LÀM (DON'T)</strong>Không hiển thị số <code>0</code> thay cho dữ liệu chưa phát sinh, không đặt quá 6 ô trên 1 hàng Bento, không tự cộng gộp chỉ tiêu cha với chỉ tiêu con.", "<strong>DON'T</strong>Show <code>0</code> for data that does not exist yet, put more than 6 cells in one bento row, or sum a parent target with its child targets.", "<strong>금지 (DON'T)</strong>아직 없는 데이터를 <code>0</code>으로 표시하지 않습니다. 벤토 한 줄에 6칸을 넘기지 않고, 상위 목표와 하위 목표를 합산하지 않습니다.")}</div>
      </div>`

    $('scCqiSlider').addEventListener('input', (e) => {
      state.cqiWidth = Number(e.target.value)
      stage.querySelector('.sc-cqi-stage').style.width = state.cqiWidth + '%'
      stage.querySelector('.ds-card-head strong').textContent = state.cqiWidth + '%'
    })
    stage.querySelectorAll('[data-pbento]').forEach((b) => b.addEventListener('click', () => {
      state.panelBentoSel = state.panelBentoSel === b.dataset.pbento ? 'all' : b.dataset.pbento
      renderSection()
    }))
  }

  function renderCharts(stage) {
    // 1. Line / Area Trend data (10 days: current vs prior)
    const days = ['03', '05', '07', '09', '11', '13', '15', '17', '19', '21'].map((d) => L(`${d}/12`, `Dec ${Number(d)}`, `12.${d}`))
    const cur = [420, 480, 510, 495, 640, 720, 680, 790, 745, 860]
    const prev = [380, 410, 430, 460, 520, 590, 570, 610, 630, 670]
    const w = 620, h = 190, left = 44, end = 604, top = 16, base = 162, peak = 1000
    const px = (i) => left + (i * (end - left)) / (days.length - 1)
    const py = (v) => base - ((base - top) * v) / peak
    const linePath = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)} ${py(v).toFixed(1)}`).join(' ')
    const fj = state.trendFocus

    // 2. Stacked Column data (10 days x 3 platforms)
    const stackData = [
      { d: '12', vals: [18, 12, 6] }, { d: '13', vals: [22, 15, 7] }, { d: '14', vals: [16, 11, 5] },
      { d: '15', vals: [28, 19, 8] }, { d: '16', vals: [24, 16, 6] }, { d: '17', vals: [20, 14, 7] },
      { d: '18', vals: [26, 18, 9] }, { d: '19', vals: [31, 21, 8] }, { d: '20', vals: [29, 17, 7] },
      { d: '21', vals: [35, 24, 10] },
    ]
    const stackTop = 75
    const stackSeries = [
      { name: 'Shopee', color: 'var(--ds-cat-1)' },
      { name: 'TikTok Shop', color: 'var(--ds-cat-2)' },
      { name: 'Website', color: 'var(--ds-cat-3)' },
    ]

    // 3. Donut Share data
    const slices = [
      { name: 'Shopee', val: 1245, color: 'var(--ds-cat-1)' },
      { name: 'TikTok Shop', val: 842, color: 'var(--ds-cat-2)' },
      { name: 'Website', val: 363, color: 'var(--ds-cat-3)' },
      { name: 'B2B / Pop-up', val: 195, color: 'var(--ds-cat-4)' },
    ]
    const dTotal = slices.reduce((s, x) => s + x.val, 0)
    const R = 48, C = 2 * Math.PI * R
    let dOff = 0
    const activeSlice = state.donutPicked >= 0 ? slices[state.donutPicked] : null

    // 4. Horizontal Ranked Performance Bars + Benchmark
    const perfRows = [
      { name: 'hince True Dimension Balm', val: 5.2, color: 'var(--ds-cat-2)' },
      { name: 'BBIA Glow Lip Tint #01', val: 4.8, color: 'var(--ds-cat-1)' },
      { name: 'hince Mood Enhancer', val: 4.5, color: 'var(--ds-cat-1)' },
      { name: 'LIPHIP Longlasting Tint #09', val: 3.1, color: 'var(--ds-warning)' },
    ]
    const perfMax = 6.0, benchVal = 4.0

    // 5. Diverging A/B Delta Bars
    const deltaRows = [
      { name: 'Shopee · BBIA', pct: 24.5 },
      { name: 'TikTok · hince', pct: 18.2 },
      { name: 'Website · BBIA', pct: -8.4 },
      { name: 'Shopee · LIPHIP', pct: -14.6 },
    ]

    stage.innerHTML = `
      <div class="ds-page-head"><div><h1>${L('Quy Tắc Biểu Đồ & Trực Quan Hóa Dữ Liệu (6 Biểu Đồ Chuẩn)', 'Chart & data visualization rules (6 standard charts)', '차트와 데이터 시각화 규칙 (표준 차트 6종)')}</h1><p style="margin-top:4px">${sampleNote()}</p></div></div>

      <section class="ds-info-panel">
        <div class="ds-section-head">
          <h2>${L('1. Biểu đồ Đường / Vùng xu hướng + Kỳ trước nét đứt (Hover để soi Crosshair &amp; Tooltip)', '1. Line / area trend + dashed prior period (hover for crosshair &amp; tooltip)', '1. 선 / 영역 추이 + 이전 기간 점선 (마우스를 올리면 십자선과 툴팁 표시)')}</h2>
          <div class="ds-section-action">
            <div class="ds-legend">
              <span class="ds-legend-item"><i class="ds-legend-dot" style="background:var(--ds-accent)"></i>${L('Kỳ này (Tr ₫)', 'This period (M ₫)', '현재 기간 (₫)')}</span>
              <span class="ds-legend-item"><i class="ds-legend-dash"></i>${L('Kỳ trước (nét đứt)', 'Prior period (dashed)', '이전 기간 (점선)')}</span>
            </div>
          </div>
        </div>
        <div class="ds-trend-wrap" id="scTrendWrap">
          <svg class="ds-trend-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${L('Xu hướng doanh thu theo ngày', 'Daily revenue trend', '일별 매출 추이')}">
            <defs>
              <linearGradient id="dsTrendShade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--ds-accent)" stop-opacity="0.22" />
                <stop offset="100%" stop-color="var(--ds-accent)" stop-opacity="0.01" />
              </linearGradient>
            </defs>
            ${[0, 250, 500, 750, 1000].map((v, i) => `
              <line x1="${left}" x2="${end}" y1="${py(v)}" y2="${py(v)}" stroke="var(--ds-rule)" ${i ? 'stroke-dasharray="4 4"' : ''} />
              <text x="${left - 8}" y="${py(v) + 4}" text-anchor="end">${L(`${v}tr`, `${v}M`, mil(v))}</text>`).join('')}
            <path d="${linePath(cur)} L${px(days.length - 1)} ${base} L${left} ${base} Z" fill="url(#dsTrendShade)" />
            <path d="${linePath(prev)}" fill="none" stroke="var(--ds-chart-compare)" stroke-width="2" stroke-dasharray="4 5" stroke-linejoin="round" />
            <path d="${linePath(cur)}" fill="none" stroke="var(--ds-accent)" stroke-width="2.5" stroke-linejoin="round" />
            <line x1="${px(fj)}" x2="${px(fj)}" y1="${top}" y2="${base}" stroke="var(--ds-accent)" stroke-dasharray="3 3" />
            <circle cx="${px(fj)}" cy="${py(prev[fj])}" r="3.5" fill="var(--ds-chart-compare)" stroke="var(--ds-paper)" stroke-width="1.5" />
            <circle cx="${px(fj)}" cy="${py(cur[fj])}" r="4.5" fill="var(--ds-accent)" stroke="var(--ds-paper)" stroke-width="2" />
            ${days.map((d, i) => `
              <text x="${px(i)}" y="${h - 4}" text-anchor="${i === 0 ? 'start' : i === days.length - 1 ? 'end' : 'middle'}">${d}</text>
              <rect x="${px(i) - 26}" y="${top}" width="52" height="${base - top}" fill="transparent" style="cursor:pointer" data-trend-i="${i}"><title>${L(`${d}: ${cur[i]}tr / ${prev[i]}tr`, `${d}: ${cur[i]}M / ${prev[i]}M`, `${d}: ${mil(cur[i])} / ${mil(prev[i])}`)}</title></rect>`).join('')}
          </svg>
          <div class="ds-chart-tip" style="left:${Math.max(16, Math.min(84, (px(fj) / w) * 100))}%">
            <strong>${L(`${days[fj]}/2026`, `${days[fj]}, 2026`, `2026.${days[fj]}`)}</strong>
            <div class="ds-chart-tip-row"><span>${L('Kỳ này', 'This period', '현재 기간')}</span><strong>${L(`${cur[fj]} Tr ₫`, `${cur[fj]}M ₫`, mil(cur[fj]) + ' ₫')}</strong></div>
            <div class="ds-chart-tip-row"><span>${L('Kỳ trước', 'Prior period', '이전 기간')}</span><span>${L(`${prev[fj]} Tr ₫`, `${prev[fj]}M ₫`, mil(prev[fj]) + ' ₫')}</span></div>
          </div>
        </div>
      </section>

      <div class="sc-grid-2">
        <section class="ds-info-panel">
          <div class="ds-section-head">
            <h2>${L('2. Cột chồng theo ngày (Bấm cột để lọc · Phím ← →)', '2. Daily stacked columns (click a column to filter · ← → keys)', '2. 일별 누적 막대 (막대를 누르면 필터 · ← → 키)')}</h2>
            <span class="ds-section-meta">${L('Trục Y bắt đầu từ 0', 'Y axis starts at 0', 'Y축은 0부터 시작')}</span>
          </div>
          <div class="ds-stack-grid" role="group" aria-label="${L('Chi tiêu theo ngày', 'Daily spend', '일별 지출')}">
            ${[0, 25, 50, 75].map((v, i) => `<div class="ds-stack-guide" style="bottom:${(i / 3) * 100}%"><span>${L(`${v}tr`, `${v}M`, mil(v))}</span></div>`).join('')}
            ${stackData.map((col, idx) => `
              <button type="button" class="ds-stack-col" data-stack-i="${idx}" aria-pressed="${state.stackPicked === idx}" aria-label="${L(`Ngày ${col.d}: tổng ${col.vals.reduce((a, b) => a + b, 0)} triệu`, `Dec ${col.d}: total ${col.vals.reduce((a, b) => a + b, 0)}M`, `12월 ${col.d}일: 합계 ${col.vals.reduce((a, b) => a + b, 0)}백만`)}">
                ${col.vals.map((v, j) => `<span class="ds-stack-seg" style="height:${(v / stackTop) * 100}%;background:${stackSeries[j].color}"></span>`).join('')}
                <span class="ds-stack-axis">${col.d}</span>
              </button>`).join('')}
          </div>
          <div class="ds-legend">
            ${stackSeries.map((s) => `<span class="ds-legend-item"><i class="ds-legend-dot" style="background:${s.color}"></i>${s.name}</span>`).join('')}
          </div>
        </section>

        <section class="ds-info-panel">
          <div class="ds-section-head">
            <h2>${L('3. Donut Tỷ trọng + Chú giải bấm lọc', '3. Share-of-total donut + click-to-filter legend', '3. 비중 도넛 + 누르면 필터가 적용되는 범례')}</h2>
            <span class="ds-section-meta">${L('Cấm ghi chữ lên lát cắt', 'No labels on slices', '조각 위 글자 금지')}</span>
          </div>
          <div class="ds-mix">
            <div class="ds-donut">
              <svg viewBox="0 0 120 120" role="img" aria-label="${L('Tỷ trọng doanh thu theo kênh', 'Revenue share by channel', '채널별 매출 비중')}">
                ${slices.map((s, idx) => {
                  const len = (s.val / dTotal) * C
                  const seg = `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${s.color}" stroke-width="${state.donutPicked === idx ? 20 : 16}" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-dOff).toFixed(1)}" opacity="${state.donutPicked < 0 || state.donutPicked === idx ? 1 : 0.35}" />`
                  dOff += len
                  return seg
                }).join('')}
              </svg>
              <div class="ds-donut-center">
                <strong>${mil(activeSlice ? activeSlice.val : dTotal)}</strong>
                <small>${activeSlice ? esc(activeSlice.name) : L('Tổng 4 kênh', '4-channel total', '4개 채널 합계')}</small>
              </div>
            </div>
            <div class="ds-slice-list">
              ${slices.map((s, idx) => `
                <button type="button" class="ds-slice-btn" data-donut-i="${idx}" aria-pressed="${state.donutPicked === idx}">
                  <i class="ds-legend-dot" style="background:${s.color}"></i>
                  <span>${esc(s.name)}</span>
                  <span class="ds-slice-val">${mil(s.val)}</span>
                  <span class="ds-slice-pct">${Math.round((s.val / dTotal) * 100)}%</span>
                </button>`).join('')}
            </div>
          </div>
        </section>
      </div>

      <div class="sc-grid-2">
        <section class="ds-info-panel">
          <div class="ds-section-head">
            <h2>${L('4. Thanh ngang xếp hạng + Đường mục tiêu Benchmark', '4. Ranked bars + benchmark line', '4. 순위 가로 막대 + 벤치마크 목표선')}</h2>
          </div>
          <div class="ds-perf-bars">
            ${perfRows.map((r) => `
              <div class="ds-perf-row">
                <span>${esc(r.name)}</span>
                <span class="ds-perf-val">${r.val.toFixed(1)}×</span>
                <div class="ds-bar-track">
                  <span class="ds-bar-fill" style="width:${(r.val / perfMax) * 100}%;background:${r.color}"></span>
                  <span class="ds-benchmark-mark" style="left:${(benchVal / perfMax) * 100}%" title="${L('Mục tiêu 4.0×', 'Target 4.0×', '목표 4.0×')}"></span>
                </div>
              </div>`).join('')}
          </div>
          <span class="ds-benchmark-key"><i></i>${L('Ngưỡng mục tiêu ROAS: 4,0×', 'ROAS target: 4.0×', 'ROAS 목표: 4.0×')}</span>
        </section>

        <section class="ds-info-panel">
          <div class="ds-section-head">
            <h2>${L('5. Biểu đồ Phân kỳ Chênh lệch A / B (Trục 0 ở giữa)', '5. Diverging A / B delta (0 axis in the middle)', '5. A / B 증감 양방향 막대 (가운데가 0)')}</h2>
          </div>
          <div class="ds-delta-bars">
            ${deltaRows.map((r) => {
              const wPct = Math.min(50, Math.abs(r.pct) * 1.6)
              const pos = r.pct >= 0
              return `<div class="ds-delta-row">
                <span class="ds-ellipsis">${esc(r.name)}</span>
                <div class="ds-delta-axis">
                  <span class="ds-delta-fill" style="left:${pos ? 50 : 50 - wPct}%;width:${wPct}%;background:var(--ds-${pos ? 'positive' : 'negative'})"></span>
                </div>
                <span class="ds-delta-num" style="color:var(--ds-${pos ? 'positive' : 'negative'})">${pos ? '+' : ''}${r.pct}%</span>
              </div>`
            }).join('')}
          </div>
        </section>
      </div>

      <div class="sc-grid-2">
        <div class="sc-rule-do">${L('<strong>QUY TẮC BẮT BUỘC (DO)</strong>Trục Y biểu đồ cột luôn bắt đầu từ <code>0</code>; dùng nét đứt <code>--ds-chart-compare</code> cho kỳ trước; hỗ trợ điều hướng bàn phím <code>← → Home End Esc</code>; tooltip luôn hiện số chi tiết hơn trục.', '<strong>DO</strong>Start the Y axis of column charts at <code>0</code>. Draw the prior period dashed with <code>--ds-chart-compare</code>. Support the <code>← → Home End Esc</code> keys. Show more precise numbers in the tooltip than on the axis.', '<strong>필수 (DO)</strong>막대 차트의 Y축은 항상 <code>0</code>에서 시작하고, 이전 기간은 <code>--ds-chart-compare</code> 점선으로 그립니다. <code>← → Home End Esc</code> 키로 이동할 수 있어야 하며, 툴팁에는 축보다 자세한 수치를 표시합니다.')}</div>
        <div class="sc-rule-dont">${L("<strong>CẤM DÙNG (DON'T)</strong>Không vẽ biểu đồ 3D, pie đặc không tâm, không ghi nhãn đè lên lát cắt, không xoay chữ trục X 45°, không chọn màu chuỗi ngoài bảng <code>--ds-cat-1..8</code>.", "<strong>DON'T</strong>Draw 3D charts or solid pies, put labels on slices, rotate X-axis text 45°, or pick series colors outside <code>--ds-cat-1..8</code>.", "<strong>금지 (DON'T)</strong>3D 차트와 가운데가 막힌 파이 차트를 그리지 않습니다. 조각 위에 글자를 겹치거나 X축 글자를 45° 기울이지 않고, 계열색은 <code>--ds-cat-1..8</code> 안에서만 고릅니다.")}</div>
      </div>`

    stage.querySelectorAll('[data-trend-i]').forEach((rect) => rect.addEventListener('mouseenter', () => {
      state.trendFocus = Number(rect.dataset.trendI)
      renderSection()
    }))
    stage.querySelectorAll('[data-stack-i]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.stackI)
        state.stackPicked = state.stackPicked === i ? -1 : i
        renderSection()
      })
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { state.stackPicked = -1; renderSection() }
        else if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
          e.preventDefault()
          const curI = Number(btn.dataset.stackI)
          const next = Math.max(0, Math.min(stackData.length - 1, curI + (e.key === 'ArrowRight' ? 1 : -1)))
          state.stackPicked = next
          renderSection()
          stage.querySelector(`[data-stack-i="${next}"]`)?.focus()
        }
      })
    })
    stage.querySelectorAll('[data-donut-i]').forEach((btn) => btn.addEventListener('click', () => {
      const i = Number(btn.dataset.donutI)
      state.donutPicked = state.donutPicked === i ? -1 : i
      renderSection()
    }))
  }

  function renderCalendarSpec(stage) {
    const views = [['day', L('Ngày', 'Day', '일')], ['week', L('Tuần', 'Week', '주')], ['month', L('Tháng', 'Month', '월')], ['quarter', L('Quý', 'Quarter', '분기')], ['year', L('Năm', 'Year', '년')]]
    const layers = [['all', L('Tất cả', 'All', '전체')], ['campaign', L('Chiến dịch', 'Campaigns', '캠페인')], ['shoot', L('Lịch quay', 'Shoots', '촬영')], ['ops', L('Vận hành', 'Operations', '운영')], ['review', L('Rà soát', 'Review', '검토')]]
    const statuses = [['draft', L('Nháp', 'Draft', '초안')], ['active', L('Đang chạy', 'Running', '진행 중')], ['done', L('Hoàn tất', 'Done', '완료')], ['cancelled', L('Đã hủy', 'Cancelled', '취소됨')]]
    const layerName = Object.fromEntries(layers), statusName = Object.fromEntries(statuses)
    const layerTone = {
      campaign: ['var(--ds-cat-1)', 'var(--ds-cat-1-bg)'],
      shoot: ['var(--ds-cat-4)', 'var(--ds-cat-4-bg)'],
      ops: ['var(--ds-cat-2)', 'var(--ds-cat-2-bg)'],
      review: ['var(--ds-cat-3)', 'var(--ds-cat-3-bg)'],
    }
    const allEvs = [
      { id: 'E1', day: 8, span: 1, hour: 9, dur: 2, title: L('Chốt brief BBIA Tết', 'Lock the BBIA Tet brief', 'BBIA 설 브리프 확정'), layer: 'ops', brand: 'BBIA', status: 'done' },
      { id: 'E2', day: 11, span: 3, hour: 0, dur: 0, allDay: true, title: L('Mega Sale 12.12 Shopee (3 ngày)', 'Shopee 12.12 Mega Sale (3 days)', 'Shopee 12.12 메가 세일 (3일간)'), layer: 'campaign', brand: 'BBIA', status: 'active' },
      { id: 'E3', day: 15, span: 1, hour: 10, dur: 3, title: 'Shooting Studio B2 · hince', layer: 'shoot', brand: 'hince', status: 'active' },
      { id: 'E4', day: 22, span: 1, hour: 9, dur: 1.5, title: L('Review KPI Tuần 4', 'Week 4 KPI review', '4주차 KPI 리뷰'), layer: 'review', brand: 'hince', status: 'active' },
      { id: 'E5', day: 22, span: 1, hour: 11, dur: 2, title: 'Livestream BBIA Glow', layer: 'campaign', brand: 'BBIA', status: 'active' },
      { id: 'E6', day: 22, span: 1, hour: 14, dur: 1.5, title: L('Họp đồng bộ Design System (nháp)', 'Design System sync (draft)', 'Design System 싱크 회의 (초안)'), layer: 'ops', brand: 'LIPHIP', status: 'draft' },
      { id: 'E7', day: 22, span: 1, hour: 16, dur: 1, title: L('Quay bổ sung (đã hủy)', 'Extra shoot (cancelled)', '추가 촬영 (취소됨)'), layer: 'shoot', brand: 'BBIA', status: 'cancelled' },
      { id: 'E8', day: 25, span: 2, hour: 0, dur: 0, allDay: true, title: 'Christmas Flash Sale', layer: 'campaign', brand: 'LIPHIP', status: 'active' },
    ]
    const cur = state.calDate, yr = cur.getFullYear(), mo = cur.getMonth()
    const covers = { quarter: 3, year: 12 }[state.calView] ?? 1 // months in the period on screen
    const startOf = (e) => new Date(2026, 11, e.day)
    const onDay = (e, d) => d >= startOf(e) && d < addDays(startOf(e), e.span)
    const isToday = (d) => +d === +TODAY
    const hasSamples = yr === 2026 && Math.floor(mo / covers) === Math.floor(11 / covers)
    const evs = allEvs.filter((e) => hasSamples && (state.calLayer === 'all' || e.layer === state.calLayer) && (!state.calBrand || e.brand === state.calBrand))
    const filterCount = state.calBrand ? 1 : 0
    const wd = L('T2 T3 T4 T5 T6 T7 CN', 'Mon Tue Wed Thu Fri Sat Sun', '월 화 수 목 금 토 일').split(' ')

    const renderViewBody = () => {
      if (state.calAux === 'list') {
        return `<div class="ds-card"><div class="ds-table-scroll"><table class="ds-table">
          <thead><tr><th>${L('Ngày / Giờ', 'Date / time', '날짜 / 시간')}</th><th>${L('Hoạt động', 'Activity', '일정')}</th><th>${L('Lớp', 'Layer', '레이어')}</th><th>${L('Thương hiệu', 'Brand', '브랜드')}</th><th>${L('Trạng thái', 'Status', '상태')}</th></tr></thead>
          <tbody>${evs.map((e) => `<tr><td>${dayLabel(startOf(e))} · ${e.allDay ? L('Cả ngày', 'All day', '종일') : e.hour + ':00'}</td><td><strong>${esc(e.title)}</strong></td><td><span class="ds-badge">${layerName[e.layer]}</span></td><td>${e.brand}</td><td><span class="ds-badge ds-badge--${e.status === 'done' ? 'positive' : e.status === 'cancelled' ? 'negative' : 'info'}">${statusName[e.status]}</span></td></tr>`).join('')}</tbody>
        </table></div></div>`
      }
      if (state.calAux === 'board') {
        return `<div class="ds-board">${statuses.map(([st, lbl]) => {
          const items = evs.filter((e) => e.status === st)
          return `<div class="ds-board-col"><div class="ds-cluster" style="justify-content:space-between"><strong>${lbl}</strong><span class="ds-badge">${items.length}</span></div>${items.map((e) => `<div class="ds-card" style="padding:10px 12px"><strong style="font-size:12px">${esc(e.title)}</strong><div class="ds-meta" style="margin-top:4px">${dayLabel(startOf(e))} · ${e.brand}</div></div>`).join('') || '<div class="ds-meta">' + L('Trống', 'Empty', '없음') + '</div>'}</div>`
        }).join('')}</div>`
      }

      if (state.calView === 'day' || state.calView === 'week') {
        const cols = state.calView === 'day'
          ? [{ d: cur, lbl: `${wd[weekdayOf(cur)]} · ${dayLabel(cur)}` }]
          : wd.map((w, i) => { const d = addDays(cur, i - weekdayOf(cur)); return { d, lbl: `${w} · ${d.getDate()}` } })
        const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
        const tmpl = `56px repeat(${cols.length}, minmax(0, 1fr))`
        return `<div class="ds-hours-board">
          <div class="ds-hours-head" style="grid-template-columns:${tmpl}">
            <span class="ds-hours-gutter-lbl">GMT+7</span>
            ${cols.map((c) => `<div class="ds-hours-col-head${isToday(c.d) ? ' is-today' : ''}">${c.lbl}</div>`).join('')}
          </div>
          <div class="ds-hours-allday" style="grid-template-columns:${tmpl}">
            <span class="ds-hours-gutter-lbl">${L('Cả ngày', 'All day', '종일')}</span>
            ${cols.map((c) => `<div style="padding:0 4px;border-left:1px solid var(--ds-rule)">${evs.filter((e) => e.allDay && onDay(e, c.d)).map((e) => {
              const [fg, bg] = layerTone[e.layer]
              return `<span class="ds-cal-event" style="--ds-ev-fg:${fg};--ds-ev-bg:${bg}">${esc(e.title)}</span>`
            }).join('')}</div>`).join('')}
          </div>
          <div class="ds-hours-scroll">
            <div class="ds-hours-grid" style="grid-template-columns:${tmpl}">
              <div class="ds-hour-labels">${hours.map((hr) => `<div class="ds-hour-label">${String(hr).padStart(2, '0')}:00</div>`).join('')}</div>
              ${cols.map((c) => `<div class="ds-hour-col">
                ${hours.map(() => '<div class="ds-hour-slot"></div>').join('')}
                ${isToday(c.d) ? '<div class="ds-now-line" style="top:198px" title="' + L('Hiện tại 10:40', 'Now 10:40', '현재 10:40') + '"></div>' : ''}
                ${evs.filter((e) => !e.allDay && onDay(e, c.d)).map((e) => {
                  const [fg, bg] = layerTone[e.layer]
                  const topPx = (e.hour - 8) * 74
                  const hPx = Math.max(42, e.dur * 74 - 4)
                  return `<div class="ds-appointment${e.status === 'draft' ? ' is-draft' : ''}${e.status === 'cancelled' ? ' is-cancelled' : ''}" style="top:${topPx}px;height:${hPx}px;--ds-ev-fg:${fg};--ds-ev-bg:${bg}"><strong>${esc(e.title)}</strong><small>${e.hour}:00 · ${e.brand}</small></div>`
                }).join('')}
              </div>`).join('')}
            </div>
          </div>
        </div>`
      }

      if (state.calView === 'quarter' || state.calView === 'year') {
        const list = Array.from({ length: covers }, (_, i) => mo - (mo % covers) + i)
        return `<div class="ds-mini-grid${state.calView === 'year' ? ' ds-mini-grid--year' : ''}">
          ${list.map((m) => {
            const totalActs = ((m + 1) * 7) % 19 + 4
            return `<div class="ds-mini-month">
              <button type="button" class="ds-mini-head" data-drill-month="${m}"><span>${L(`Tháng ${m + 1}`, new Date(yr, m).toLocaleString('en-US', { month: 'long' }), `${m + 1}월`)}</span><span class="ds-meta">${L(`${totalActs} mục`, `${totalActs} items`, `${totalActs}개`)}</span></button>
              <div class="ds-mini-days">
                ${wd.map((w) => `<span class="ds-mini-wd">${w}</span>`).join('')}
                ${Array.from({ length: daysIn(yr, m) }, (_, i) => {
                  const d = new Date(yr, m, i + 1), n = i + 1
                  const heat = isToday(d) ? 4 : ((n * 5 + m * 3) % 11 === 0 ? 3 : (n + m) % 5 === 0 ? 2 : (n + m) % 3 === 0 ? 1 : 0)
                  return `<button type="button" class="ds-mini-day ds-heat-${heat}"${i ? '' : ` style="grid-column-start:${weekdayOf(d) + 1}"`} data-drill-day="${+d}" title="${dayLabel(d)}: ${L('mức', 'level', '밀도')} ${heat === 4 ? '4+' : heat}">${n}</button>`
                }).join('')}
              </div>
            </div>`
          }).join('')}
        </div>`
      }

      // Default: Month View with multi-day spans & Day Panel
      const lead = weekdayOf(new Date(yr, mo, 1))
      const cells = Array.from({ length: Math.ceil((lead + daysIn(yr, mo)) / 7) * 7 }, (_, i) => new Date(yr, mo, 1 - lead + i))
      const dayItems = evs.filter((e) => onDay(e, cur))
      return `<div class="ds-cal-workspace">
        <div class="ds-month-board">
          <div class="ds-weekdays">${wd.map((w) => `<span>${w}</span>`).join('')}</div>
          <div class="ds-month-grid">
            ${cells.map((d) => {
              const cEvs = evs.filter((e) => onDay(e, d))
              return `<button type="button" class="ds-day-cell${d.getMonth() !== mo ? ' is-outside' : ''}${isToday(d) ? ' is-today' : ''}${+d === +cur ? ' is-selected' : ''}" data-pick-day="${+d}">
                <span class="ds-day-num">${d.getDate()}</span>
                ${cEvs.slice(0, 2).map((e) => {
                  const [fg, bg] = layerTone[e.layer]
                  const isCont = d > startOf(e)
                  const isNext = onDay(e, addDays(d, 1))
                  const cls = [isCont ? 'is-cont' : '', isNext ? 'is-next' : '', e.status === 'done' ? 'is-done' : '', e.status === 'cancelled' ? 'is-cancelled' : '', e.status === 'draft' ? 'is-draft' : ''].filter(Boolean).join(' ')
                  return `<span class="ds-cal-event ${cls}" style="--ds-ev-fg:${fg};--ds-ev-bg:${bg}">${isCont ? '↳ ' : ''}${esc(e.title)}</span>`
                }).join('')}
                ${cEvs.length > 2 ? `<span class="ds-cal-more">${L(`+${cEvs.length - 2} mục`, `+${cEvs.length - 2} more`, `+${cEvs.length - 2}개`)}</span>` : ''}
              </button>`
            }).join('')}
          </div>
        </div>
        <aside class="ds-day-panel">
          <h3>${L(`Ngày ${cur.getDate()}/${mo + 1}/${yr}`, `${dayLabel(cur)}, ${yr}`, `${yr}년 ${dayLabel(cur)}`)}</h3>
          ${dayItems.length ? dayItems.map((e) => {
            const [fg, bg] = layerTone[e.layer]
            return `<div class="ds-info-row"><div><strong style="font-size:12.5px">${esc(e.title)}</strong><div class="ds-meta">${e.allDay ? L('Cả ngày', 'All day', '종일') : e.hour + ':00'} · ${e.brand} · ${statusName[e.status]}</div></div><span class="ds-badge" style="background:${bg};color:${fg}">${layerName[e.layer]}</span></div>`
          }).join('') : `<div class="ds-empty" style="min-height:110px">${ico('inbox', 20)}<span class="ds-empty-desc">${L('Không có lịch ngày này', 'Nothing on this day', '이날은 일정이 없습니다')}</span></div>`}
        </aside>
      </div>`
    }

    stage.innerHTML = `
      <div class="ds-calendar-shell">
        <div class="ds-page-head">
          <div class="ds-period-nav">
            <button type="button" class="ds-icon-btn is-surface" data-cal-step="-1" aria-label="${L('Kỳ trước', 'Previous period', '이전 기간')}">${ico('chevronLeft', 16)}</button>
            <h1 class="ds-h1--period">${covers === 3 ? L(`Quý ${Math.floor(mo / 3) + 1} · ${yr}`, `Q${Math.floor(mo / 3) + 1} ${yr}`, `${yr}년 ${Math.floor(mo / 3) + 1}분기`) : covers === 12 ? L(`Năm ${yr}`, `${yr}`, `${yr}년`) : L(`Tháng ${mo + 1} ${yr}`, cur.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }), `${yr}년 ${mo + 1}월`)}</h1>
            <button type="button" class="ds-icon-btn is-surface" data-cal-step="1" aria-label="${L('Kỳ sau', 'Next period', '다음 기간')}">${ico('chevronRight', 16)}</button>
            <button type="button" class="ds-btn" data-cal-today>${L('Hôm nay', 'Today', '오늘')}</button>
          </div>
          <div class="ds-cluster">
            <div class="ds-seg" role="group" aria-label="${L('5 chế độ lịch chính', '5 main calendar views', '캘린더 기본 보기 5가지')}">
              ${views.map(([k, lbl]) => `<button type="button" class="ds-seg-btn" data-cv="${k}" aria-pressed="${state.calView === k && state.calAux === 'grid'}">${lbl}</button>`).join('')}
            </div>
          </div>
        </div>

        <div class="ds-cal-bar">
          <div class="ds-cal-layers" role="group" aria-label="${L('Lớp sự kiện', 'Event layers', '일정 레이어')}">
            ${layers.map(([k, lbl]) => `<button type="button" class="ds-layer-chip" data-cl="${k}" aria-pressed="${state.calLayer === k}">${lbl}</button>`).join('')}
          </div>
          <div class="ds-cluster">
            <span class="ds-meta">${L(`${evs.length} mục`, `Items: ${evs.length}`, `${evs.length}개`)}</span>
            ${(state.calView === 'quarter' || state.calView === 'year') && state.calAux === 'grid' ? `<span class="ds-density-key" aria-label="${L('Chú giải mật độ', 'Density legend', '밀도 범례')}"><span>${L('Ít', 'Less', '적음')}</span><i class="ds-heat-0"></i><i class="ds-heat-1"></i><i class="ds-heat-2"></i><i class="ds-heat-3"></i><i class="ds-heat-4"></i><span>4+</span></span>` : ''}
            <button type="button" class="ds-filter-trigger" data-cft aria-expanded="${state.calFiltersOpen}" aria-controls="scCalF1" data-applied="${filterCount > 0}">${ico('sliders', 14)}<span>${L('Bộ lọc', 'Filters', '필터')}${filterCount ? ' · ' + filterCount : ''}</span></button>
            <div class="ds-view-seg" role="group" aria-label="${L('Kiểu trình bày phụ', 'Secondary layout', '보조 보기')}">
              <button type="button" class="ds-icon-btn" data-caux="grid" aria-pressed="${state.calAux === 'grid'}" title="${L('Lưới lịch', 'Calendar grid', '캘린더 그리드')}" aria-label="${L('Lưới lịch', 'Calendar grid', '캘린더 그리드')}">${ico('grid', 15)}</button>
              <button type="button" class="ds-icon-btn" data-caux="list" aria-pressed="${state.calAux === 'list'}" title="${L('Danh sách', 'List', '목록')}" aria-label="${L('Danh sách', 'List', '목록')}">${ico('list', 15)}</button>
              <button type="button" class="ds-icon-btn" data-caux="board" aria-pressed="${state.calAux === 'board'}" title="${L('Bảng trạng thái', 'Status board', '상태 보드')}" aria-label="${L('Bảng trạng thái', 'Status board', '상태 보드')}">${ico('kanban', 15)}</button>
            </div>
          </div>
        </div>

        <div id="scCalF1" class="ds-inline-filters" ${state.calFiltersOpen ? '' : 'hidden'}>
          <select class="ds-select" data-cal-brand aria-label="${L('Lọc thương hiệu', 'Filter by brand', '브랜드 필터')}">
            <option value="">${L('Mọi thương hiệu', 'All brands', '전체 브랜드')}</option>
            <option value="BBIA" ${state.calBrand === 'BBIA' ? 'selected' : ''}>BBIA</option>
            <option value="hince" ${state.calBrand === 'hince' ? 'selected' : ''}>hince</option>
            <option value="LIPHIP" ${state.calBrand === 'LIPHIP' ? 'selected' : ''}>LIPHIP</option>
          </select>
          <button type="button" class="ds-link ds-link--muted" data-cal-reset ${filterCount ? '' : 'disabled'}>${ico('rotateCcw', 13)}${L('Xóa lọc', 'Reset filters', '필터 초기화')}</button>
        </div>

        ${renderViewBody()}

        <div class="sc-grid-2">
          <div class="sc-rule-do">${L('<strong>QUY TẮC LỊCH CHỐT CHUẨN</strong>Tuần luôn bắt đầu Thứ Hai; giữ nguyên ngày + lớp + bộ lọc khi chuyển chế độ; Ngày/Tuần tách hàng Cả ngày &amp; có đường Hiện tại đỏ; Quý/Năm bắt buộc có chú giải 5 bậc <code>0..4+</code>; kéo-thả chỉ bật khi có quyền ghi và hiện xác nhận thay đổi.', '<strong>CALENDAR RULES</strong>Weeks start on Monday. The date, layer and filters stay when you switch views. Day/Week have a separate All-day row &amp; a red Now line. Quarter/Year need the 5-step legend <code>0..4+</code>. Drag and drop is on only for people who can edit, and always asks to confirm the change.', '<strong>캘린더 확정 규칙</strong>한 주는 항상 월요일에 시작합니다. 보기를 바꿔도 날짜, 레이어, 필터가 그대로 유지됩니다. 일/주 보기에는 종일 행을 따로 두고 현재 시각을 빨간 선으로 표시합니다. 분기/년 보기에는 5단계 범례 <code>0..4+</code>가 꼭 있어야 합니다. 끌어서 옮기기는 편집 권한이 있을 때만 켜고, 바꾸기 전에 확인을 받습니다.')}</div>
          <div class="sc-rule-dont">${L('<strong>LỖI THƯỜNG GẶP CẦN TRÁNH</strong>Không dùng hộp lọc nổi che lưới lịch; không dùng chữ trắng trên <code>--ds-accent</code> cho ô Hôm nay ở Dark mode (dùng <code>--ds-action-bg/fg</code>); không mất ngày đang chọn khi bấm đổi Tháng → Tuần.', '<strong>COMMON MISTAKES</strong>A floating filter box that covers the calendar. White text on <code>--ds-accent</code> for Today in dark mode (use <code>--ds-action-bg/fg</code>). Losing the selected day when switching Month → Week.', '<strong>자주 하는 실수</strong>필터 상자를 띄워 캘린더를 가리는 것. 다크 모드의 오늘 칸에서 <code>--ds-accent</code> 위에 흰 글자를 쓰는 것(대신 <code>--ds-action-bg/fg</code>를 씁니다). 월 보기에서 주 보기로 바꿀 때 선택한 날짜가 사라지는 것.')}</div>
        </div>
      </div>`

    stage.querySelectorAll('[data-cv]').forEach((b) => b.addEventListener('click', () => { state.calView = b.dataset.cv; state.calAux = 'grid'; renderSection() }))
    stage.querySelectorAll('[data-cl]').forEach((b) => b.addEventListener('click', () => { state.calLayer = b.dataset.cl; renderSection() }))
    stage.querySelectorAll('[data-caux]').forEach((b) => b.addEventListener('click', () => { state.calAux = b.dataset.caux; renderSection() }))
    stage.querySelector('[data-cft]').addEventListener('click', () => { state.calFiltersOpen = !state.calFiltersOpen; renderSection() })
    stage.querySelector('[data-cal-brand]')?.addEventListener('change', (e) => { state.calBrand = e.target.value; renderSection() })
    stage.querySelector('[data-cal-reset]')?.addEventListener('click', () => { state.calBrand = ''; renderSection() })
    const goTo = (d) => { state.calDate = d; renderSection() }
    stage.querySelectorAll('[data-cal-step]').forEach((b) => b.addEventListener('click', () => {
      const n = Number(b.dataset.calStep), to = mo + n * covers
      if (state.calView === 'day' || state.calView === 'week') goTo(addDays(cur, state.calView === 'week' ? n * 7 : n))
      else goTo(new Date(yr, to, Math.min(cur.getDate(), daysIn(yr, to)))) // Jan 31 → Feb 28, not Mar 3
    }))
    stage.querySelector('[data-cal-today]').addEventListener('click', () => goTo(TODAY))
    stage.querySelectorAll('[data-pick-day]').forEach((b) => b.addEventListener('click', () => goTo(new Date(Number(b.dataset.pickDay)))))
    stage.querySelectorAll('[data-drill-month]').forEach((b) => b.addEventListener('click', () => { const m = Number(b.dataset.drillMonth); state.calView = 'month'; goTo(m === mo ? cur : new Date(yr, m, 1)) }))
    stage.querySelectorAll('[data-drill-day]').forEach((b) => b.addEventListener('click', () => { state.calView = 'day'; goTo(new Date(Number(b.dataset.drillDay))) }))
  }

  function renderComponents(stage) {
    const selectedCount = state.demoChecks.filter(Boolean).length
    stage.innerHTML = `
      <div class="ds-page-head"><h1>${L('Thành Phần, Bảng Dính, Form &amp; Drawer Trượt Phải', 'Components, sticky tables, forms &amp; right drawer', '컴포넌트, 틀 고정 표, 폼, 오른쪽 드로어')}</h1></div>

      <section class="ds-card">
        <div class="ds-card-head"><h2>${state.lang === 'ko' ? '버튼, 컨트롤, 모달, 오른쪽 상세 드로어' : 'Buttons, Controls, Native Modal &amp; Right Detail Drawer'}</h2></div>
        <div class="ds-cluster" style="margin-bottom:14px">
          <button type="button" class="ds-btn ds-btn--primary" id="scToastInfoBtn">Primary · Toast 4s</button>
          <button type="button" class="ds-btn">Secondary</button>
          <button type="button" class="ds-btn ds-btn--soft">Soft Accent</button>
          <button type="button" class="ds-btn ds-btn--ghost">Ghost</button>
          <button type="button" class="ds-btn ds-btn--danger" id="scToastErrBtn">Danger · Error 6s</button>
          <button type="button" class="ds-btn" disabled>Disabled (0.5)</button>
          <button type="button" class="ds-btn" id="scOpenModalBtn">${L('Mở Modal &lt;dialog&gt;', 'Open &lt;dialog&gt; modal', '&lt;dialog&gt; 모달 열기')}</button>
          <button type="button" class="ds-btn ds-btn--soft" id="scOpenDrawerBtn">${ico('panelRight', 14)}${L('Mở Detail Drawer', 'Open detail drawer', '상세 드로어 열기')}</button>
        </div>
        <div class="ds-cluster">
          <div class="ds-seg" role="group" aria-label="View mode">
            ${['day', 'week', 'month', 'quarter', 'year'].map((m) => `<button type="button" class="ds-seg-btn" data-demo-seg="${m}" aria-pressed="${state.demoSeg === m}">${m}</button>`).join('')}
          </div>
          <button type="button" class="ds-switch" id="scDemoSwitch" role="switch" aria-checked="${state.demoSwitch}" aria-label="Demo switch"><span class="ds-switch-thumb"></span></button>
          <label class="ds-cluster" style="gap:6px;font-size:12px"><input type="checkbox" class="ds-checkbox" checked />Checkbox</label>
          <label class="ds-cluster" style="gap:6px;font-size:12px"><input type="radio" name="demoR" class="ds-radio" checked />Radio</label>
          <span class="ds-badge ds-badge--positive">Positive</span>
          <span class="ds-badge ds-badge--negative">Overdue</span>
          <span class="ds-badge ds-badge--warning">Pending</span>
          <span class="ds-badge ds-badge--info">Info</span>
        </div>
      </section>

      <section class="ds-card">
        <div class="ds-card-head">
          <h2>${L('Hàng lọc &amp; Bộ lọc F1 (Đã vá <code>::picker-icon</code> 1 mũi tên duy nhất trên Chrome 152+)', 'Filter bar &amp; F1 filter (<code>::picker-icon</code> fixed: a single arrow on Chrome 152+)', '필터 바와 F1 필터 (<code>::picker-icon</code> 수정: Chrome 152+에서 화살표 하나만 표시)')}</h2>
        </div>
        <div class="ds-filter-bar" style="margin-bottom:10px">
          <label class="ds-search-box">${ico('search', 15)}<input type="search" placeholder="194×32 · focus 1.6px…" aria-label="Search demo" /></label>
          <select class="ds-select" aria-label="Channel"><option>Shopee (31px chevron)</option><option>TikTok Shop</option><option>Website</option></select>
          <button type="button" class="ds-filter-trigger" id="scDemoFToggle" aria-expanded="${state.demoFilterOpen}" aria-controls="scDemoInlineF" data-applied="${state.demoFilterCount > 0}">
            ${ico('sliders', 14)}<span>${L('Bộ lọc', 'Filters', '필터')}${state.demoFilterCount ? ' · ' + state.demoFilterCount : ''}</span>
          </button>
        </div>
        <div id="scDemoInlineF" class="ds-inline-filters" ${state.demoFilterOpen ? '' : 'hidden'}>
          <select class="ds-select" aria-label="Brand"><option>${L('BBIA (bo 18px)', 'BBIA (18px radius)', 'BBIA (반경 18px)')}</option><option>hince</option></select>
          <select class="ds-select" aria-label="Status"><option>${L('Đang chạy', 'Running', '진행 중')}</option><option>${L('Chờ duyệt', 'Pending approval', '승인 대기')}</option></select>
          <input class="ds-input" type="search" placeholder="${L('Từ khóa trong bộ lọc…', 'Filter by keyword…', '필터 검색어…')}" />
          <button type="button" class="ds-link ds-link--muted" id="scDemoFReset">${ico('rotateCcw', 13)}${L('Xóa lọc', 'Reset filters', '필터 초기화')}</button>
        </div>
      </section>

      <section class="ds-card">
        <div class="ds-card-head"><h2>${L('Bảng dữ liệu nâng cao (Sticky Head + Sticky Cột 1 + Sticky Tổng + Bulk Bar)', 'Advanced data table (sticky header + sticky first column + sticky total + bulk bar)', '고급 데이터 표 (머리글 고정 + 첫 열 고정 + 합계 고정 + 일괄 작업 바)')}</h2></div>
        ${selectedCount ? `<div class="ds-bulk-bar" style="margin-bottom:10px"><span>${L(`Đã chọn <strong>${selectedCount}</strong> dòng`, `Rows selected: <strong>${selectedCount}</strong>`, `<strong>${selectedCount}</strong>개 행 선택됨`)}</span><button type="button" class="ds-btn ds-btn--primary" style="min-height:28px;padding:0 12px" id="scBulkApprove">${L('Duyệt hàng loạt', 'Approve selected', '일괄 승인')}</button><button type="button" class="ds-link ds-link--muted" id="scBulkClear">${L('Bỏ chọn', 'Clear selection', '선택 해제')}</button></div>` : ''}
        <div class="ds-table-scroll" style="max-height:220px">
          <table class="ds-table ds-table--sticky-first">
            <thead><tr><th>${L('Chọn · SKU', 'Select · SKU', '선택 · SKU')}</th><th>${L('Thương hiệu', 'Brand', '브랜드')}</th><th>${L('Sàn', 'Platform', '플랫폼')}</th><th class="is-num">${L('Doanh thu', 'Revenue', '매출')}</th><th class="is-num">ROAS</th></tr></thead>
            <tbody>
              ${[['BB-GLW-01', 'BBIA', 'Shopee', '1.245.000.000 ₫', '4,8×'], ['HN-BAL-04', 'hince', 'TikTok Shop', '842.500.000 ₫', '5,2×'], ['LP-MAT-09', 'LIPHIP', 'Shopee', '363.300.000 ₫', '3,1×']].map((r, i) => `
                <tr>
                  <td><label class="ds-cluster" style="gap:8px"><input type="checkbox" class="ds-checkbox" data-tchk="${i}" ${state.demoChecks[i] ? 'checked' : ''} /><strong>${r[0]}</strong></label></td>
                  <td><span class="ds-brand-mark"><img src="./assets/marks/brands/${r[1].toLowerCase() === 'liphip' ? 'liphip.png' : r[1].toLowerCase() + '.svg'}" alt="${r[1]}" /></span></td>
                  <td><span class="ds-channel-mark"><img src="./assets/marks/platforms/${r[2] === 'Shopee' ? 'shopee.png' : 'tiktok.png'}" alt="" />${r[2]}</span></td>
                  <td class="is-num">${num(r[3])}</td><td class="is-num">${num(r[4])}</td>
                </tr>`).join('')}
            </tbody>
            <tfoot><tr><td colspan="3">${L('Tổng 3 SKU mẫu', 'Total of 3 sample SKUs', '샘플 SKU 3개 합계')}</td><td class="is-num">${num('2.450.800.000 ₫')}</td><td class="is-num">${num('4,6×')}</td></tr></tfoot>
          </table>
        </div>
      </section>

      <div class="sc-grid-2">
        <section class="ds-card">
          <div class="ds-card-head"><h2>${L('Form Validation (Giữ bản nhập khi lỗi)', 'Form validation (keeps the input on error)', '폼 검증 (오류가 나도 입력값 유지)')}</h2></div>
          <div class="ds-field" style="margin-bottom:10px">
            <label class="ds-label" for="scErrInput">${L('Ngân sách tháng (VND) *', 'Monthly budget (VND) *', '월 예산 (VND) *')}</label>
            <input id="scErrInput" class="ds-input" aria-invalid="true" value="${num('-50.000.000')}" />
            <span class="ds-field-error">${L('Giá trị ngân sách phải lớn hơn 0. Dữ liệu đã nhập được giữ nguyên để sửa.', 'The budget must be greater than 0. What you typed is kept so you can fix it.', '예산은 0보다 커야 합니다. 입력한 값은 그대로 남아 있으니 수정해 주세요.')}</span>
          </div>
        </section>
        <section class="ds-card">
          <div class="ds-card-head"><h2>${L('Skeleton Loading (0 giật bố cục)', 'Skeleton loading (0 layout shift)', '스켈레톤 로딩 (레이아웃 밀림 0)')}</h2></div>
          <div style="display:grid;gap:10px">
            <span class="ds-skeleton" style="height:18px;width:45%"></span>
            <span class="ds-skeleton" style="height:34px;width:100%"></span>
            <span class="ds-skeleton" style="height:14px;width:72%"></span>
          </div>
        </section>
      </div>

      <div class="sc-grid-3">
        <div class="ds-empty">${ico('inbox', 24)}<span class="ds-empty-title">${L('Chưa có dữ liệu', 'No data yet', '아직 데이터가 없습니다')}</span><span class="ds-empty-desc">Kind 1 · Inbox</span></div>
        <div class="ds-empty">${ico('searchX', 24)}<span class="ds-empty-title">${L('Không có kết quả phù hợp', 'No matching results', '일치하는 결과가 없습니다')}</span><button type="button" class="ds-btn">${L('Bỏ lọc', 'Clear filters', '필터 지우기')}</button></div>
        <div class="ds-empty">${ico('lock', 24)}<span class="ds-empty-title">${L('Bạn không có quyền truy cập', "You don't have access", '접근 권한이 없습니다')}</span><span class="ds-empty-desc">Kind 3 · Lock</span></div>
      </div>`

    $('scToastInfoBtn').addEventListener('click', () => toast(L('Đã lưu thành công (Info · role=status · 4s)', 'Saved (Info · role=status · 4s)', '저장했습니다 (Info · role=status · 4s)'), 'info'))
    $('scToastErrBtn').addEventListener('click', () => toast(L('Lỗi kết nối máy chủ (Error · role=alert · 6s)', 'Server connection error (Error · role=alert · 6s)', '서버 연결 오류 (Error · role=alert · 6s)'), 'error'))
    $('scDemoSwitch').addEventListener('click', () => { state.demoSwitch = !state.demoSwitch; render() })
    $('scDemoFToggle').addEventListener('click', () => { state.demoFilterOpen = !state.demoFilterOpen; render() })
    $('scDemoFReset').addEventListener('click', () => { state.demoFilterCount = state.demoFilterCount ? 0 : 2; render() })
    stage.querySelectorAll('[data-demo-seg]').forEach((b) => b.addEventListener('click', () => { state.demoSeg = b.dataset.demoSeg; render() }))
    stage.querySelectorAll('[data-tchk]').forEach((cb) => cb.addEventListener('change', () => { state.demoChecks[Number(cb.dataset.tchk)] = cb.checked; renderSection() }))
    $('scBulkApprove')?.addEventListener('click', () => toast(`${L(`Đã duyệt ${selectedCount} mục đã chọn`, `Selected items approved: ${selectedCount}`, `선택한 ${selectedCount}개 항목을 승인했습니다`)}`))
    $('scBulkClear')?.addEventListener('click', () => { state.demoChecks = [false, false, false]; renderSection() })

    $('scOpenModalBtn').addEventListener('click', () => {
      const dlg = $('scDemoDialog'), opener = document.activeElement
      dlg.innerHTML = `<div class="ds-dialog-inner">
        <div class="ds-dialog-head"><h2 id="scDemoTitle">Native &lt;dialog&gt; · showModal()</h2><button type="button" class="ds-icon-btn" data-dclose aria-label="${L('Đóng', 'Close', '닫기')}">${ico('x', 16)}</button></div>
        <div class="ds-dialog-body"><div class="ds-field"><label class="ds-label" for="demoInput">${L('Focus tự động vào ô đầu', 'Focus goes to the first field', '첫 번째 입력란에 자동 포커스')}</label><input id="demoInput" class="ds-input" data-focus placeholder="${L('Nhấn Esc hoặc bấm ra nền mờ để đóng…', 'Press Esc or click the backdrop to close…', 'Esc를 누르거나 바깥을 클릭하면 닫힙니다…')}" /></div></div>
        <div class="ds-dialog-foot"><button type="button" class="ds-btn" data-dclose>${L('Hủy', 'Cancel', '취소')}</button><button type="button" class="ds-btn ds-btn--primary" data-dclose>${L('Lưu', 'Save', '저장')}</button></div>
      </div>`
      dlg.querySelectorAll('[data-dclose]').forEach((b) => b.addEventListener('click', () => dlg.close()))
      const onClick = (e) => { if (e.target === dlg) dlg.close() }
      const onClose = () => { dlg.removeEventListener('click', onClick); dlg.removeEventListener('close', onClose); opener?.focus() }
      dlg.addEventListener('click', onClick); dlg.addEventListener('close', onClose)
      dlg.showModal(); dlg.querySelector('[data-focus]')?.focus()
    })

    $('scOpenDrawerBtn').addEventListener('click', () => {
      const dlg = $('scDrawerDialog'), opener = document.activeElement
      dlg.innerHTML = `<div class="ds-dialog-inner">
        <div class="ds-dialog-head"><h2 id="scDrawerTitle">${L('Slide-over Detail Drawer (560px · bo 20px 0 0 20px)', 'Slide-over detail drawer (560px · radius 20px 0 0 20px)', '슬라이드 상세 드로어 (560px · 반경 20px 0 0 20px)')}</h2><button type="button" class="ds-icon-btn" data-drclose aria-label="${L('Đóng', 'Close', '닫기')}">${ico('x', 16)}</button></div>
        <div class="ds-dialog-body">
          <div class="ds-info-row"><span>${L('Mã hồ sơ', 'Record ID', '기록 번호')}</span><strong>BB-GLW-01</strong></div>
          <div class="ds-info-row"><span>${L('Trạng thái', 'Status', '상태')}</span><span class="ds-badge ds-badge--positive">${L('Đang chạy', 'Running', '진행 중')}</span></div>
          <div class="ds-info-row"><span>${L('Doanh thu', 'Revenue', '매출')}</span><strong>${num('1.245.000.000 ₫')}</strong></div>
          <div class="ds-field"><label class="ds-label" for="drNote">${L('Ghi chú cập nhật', 'Update note', '업데이트 메모')}</label><textarea id="drNote" class="ds-textarea" rows="3" data-focus placeholder="${L('Mở Drawer không rời trang danh sách, Esc đóng & trả focus…', 'The drawer keeps you on the list page. Esc closes it & returns focus…', '드로어를 열어도 목록 페이지에 머물며, Esc로 닫으면 포커스가 돌아갑니다…')}"></textarea></div>
        </div>
        <div class="ds-dialog-foot"><button type="button" class="ds-btn" data-drclose>${L('Hủy', 'Cancel', '취소')}</button><button type="button" class="ds-btn ds-btn--primary" data-drclose>${L('Lưu thay đổi', 'Save changes', '변경 사항 저장')}</button></div>
      </div>`
      dlg.querySelectorAll('[data-drclose]').forEach((b) => b.addEventListener('click', () => dlg.close()))
      const onClick = (e) => { if (e.target === dlg) dlg.close() }
      const onClose = () => { dlg.removeEventListener('click', onClick); dlg.removeEventListener('close', onClose); opener?.focus() }
      dlg.addEventListener('click', onClick); dlg.addEventListener('close', onClose)
      dlg.showModal(); dlg.querySelector('[data-focus]')?.focus()
    })
  }

  function renderAgentSpec(stage) {
    const mSrc = state.demoMascotState === 'hover' ? `./assets/mascot/mr-one-hover.webp?play=${Date.now()}`
      : state.demoMascotState === 'thinking' ? './assets/mascot/mr-one-thinking.webp' : './assets/mascot/mr-one.png'
    stage.innerHTML = `
      <div class="ds-page-head"><h1>${L('AI Agent &amp; Mascot Chính Thức', 'AI Agent &amp; official mascot', 'AI Agent와 공식 마스코트')}</h1></div>
      <section class="ds-card">
        <div class="ds-card-head"><h2>${L('3 Trạng thái Mascot (Đồng nhất tuyệt đối trên mọi app)', '3 mascot states (identical in every app)', '마스코트 3가지 상태 (모든 앱에서 동일)')}</h2></div>
        <div class="sc-mascot-stage">
          <img src="${mSrc}" alt="AI Agent mascot" style="width:64px;height:64px;object-fit:contain" />
          <div class="ds-cluster">
            <button type="button" class="ds-btn ${state.demoMascotState === 'idle' ? 'ds-btn--primary' : ''}" data-mstate="idle">Idle</button>
            <button type="button" class="ds-btn ${state.demoMascotState === 'hover' ? 'ds-btn--primary' : ''}" data-mstate="hover">Hover Wave (1050ms)</button>
            <button type="button" class="ds-btn ${state.demoMascotState === 'thinking' ? 'ds-btn--primary' : ''}" data-mstate="thinking">Thinking (Busy)</button>
          </div>
          <button type="button" class="ds-agent-btn" aria-expanded="false"><img class="ds-mascot" src="${mSrc}" alt="" /><span class="ds-agent-btn-label">AI Agent</span></button>
          <button type="button" class="ds-agent-btn" aria-expanded="true"><img class="ds-mascot" src="${mSrc}" alt="" /><span class="ds-agent-btn-label">AI Agent</span></button>
        </div>
        <div class="ds-notice ds-notice--info" style="margin-top:12px">${ico('alertCircle', 16)}<span>${L('Luôn hiển thị tên <strong>AI Agent</strong> ở VI/EN/KO, trong cả ARIA, title, placeholder và tài liệu.', "Always show the name <strong>AI Agent</strong> in VI/EN/KO, including ARIA, title, placeholder and documents.", 'VI/EN/KO 모두 <strong>AI Agent</strong>라는 이름만 표시합니다. ARIA, title, placeholder, 문서에도 같은 이름을 씁니다.')}</span></div>
      </section>
      <section class="ds-card">
        <div class="ds-card-head"><h2>${L('Thứ tự gỡ lớp phím Escape (7 tầng · 1 lớp mỗi lần bấm)', 'Escape key order (7 layers · one per press)', 'Escape 키로 닫히는 순서 (7단계 · 한 번에 하나씩)')}</h2></div>
        <ol style="margin:0;padding-left:18px;display:grid;gap:6px;color:var(--ds-ink-2)">
          <li>${L('Hộp thoại <code>&lt;dialog open&gt;</code> / Drawer / Tìm kiếm <code>⌘ K</code>', '<code>&lt;dialog open&gt;</code> dialog / drawer / <code>⌘ K</code> search', '대화상자 <code>&lt;dialog open&gt;</code> / 드로어 / 검색 <code>⌘ K</code>')}</li>
          <li>${L('Ô <code>input[type="search"]</code> còn chữ → xóa chữ trước', '<code>input[type="search"]</code> with text → clear the text first', '글자가 남은 <code>input[type="search"]</code> → 글자부터 지우기')}</li>
          <li>${L('Mobile Drawer menu (trả focus về ☰)', 'Mobile menu drawer (focus returns to ☰)', '모바일 메뉴 드로어 (포커스는 ☰ 버튼으로 복귀)')}</li>
          <li>${L('Popover Thông báo / Lịch sử AI / Menu Lệnh', 'Notifications popover / AI history / command menu', '알림 팝오버 / AI 대화 기록 / 명령어 메뉴')}</li>
          <li>${L('Lớp Ngữ cảnh AI nổi (≤1020px)', 'Floating AI context layer (≤1020px)', '떠 있는 AI 컨텍스트 레이어 (≤1020px)')}</li>
          <li>${L('AI Agent Toàn màn hình → thu về Khung bên', 'Full-screen AI Agent → back to the side panel', '전체 화면 AI Agent → 사이드 패널로 축소')}</li>
          <li>${L('AI Agent Khung bên → đóng hẳn, trả focus về nút <code>AI Agent</code> (không bao giờ rơi về <code>body</code>)', 'Side-panel AI Agent → closes, and focus returns to the <code>AI Agent</code> button (never to <code>body</code>)', '사이드 패널 AI Agent → 완전히 닫히고 포커스는 <code>AI Agent</code> 버튼으로 복귀 (<code>body</code>로 빠지지 않음)')}</li>
        </ol>
      </section>`
    stage.querySelectorAll('[data-mstate]').forEach((b) => b.addEventListener('click', () => { state.demoMascotState = b.dataset.mstate; render() }))
  }

  function renderI18nAndAdopt(stage) {
    const entries = Object.entries(i18n.strings).filter(([k, v]) => {
      if (!state.i18nQuery) return true
      const q = state.i18nQuery.toLowerCase()
      return k.toLowerCase().includes(q) || v.vi.toLowerCase().includes(q) || v.en.toLowerCase().includes(q) || v.ko.toLowerCase().includes(q)
    })
    const cli = `# 1. ${L('Sinh & kiểm định bảng màu WCAG AA cho app mới', 'Generate and check a WCAG AA palette for the new app', '새 앱의 WCAG AA 팔레트 생성 및 검증')}\nnode design-system/scripts/check-brand.mjs --generate "${tokens.reservedHuesForNewApps[0].exampleLight}" --key finance --write /tmp/finance.css\n\n# 2. ${L('Sao chép gói studio-ds độc lập (gồm charts.css + calendar.css + primitives)', 'Copy the standalone studio-ds kit (includes charts.css + calendar.css + primitives)', '독립형 studio-ds 패키지 복사 (charts.css + calendar.css + primitives 포함)')}\nnode design-system/scripts/scaffold.mjs --dest ../MyNewApp/src/vendor/studio-ds --brand finance --brand-css /tmp/finance.css\n\n# 3. ${L('Chạy kiểm định tự động Playwright trước khi bàn giao', 'Run the automated Playwright audit before handover', '인계 전 Playwright 자동 검증 실행')}\nnode design-system/scripts/audit-app.mjs http://localhost:5173`
    const items = [
      ['c1', L('Sinh & đạt 23/23 cặp WCAG AA Sáng/Tối bằng check-brand.mjs', 'Palette generated and passing 23/23 WCAG AA light/dark pairs with check-brand.mjs', 'check-brand.mjs로 팔레트를 만들고 라이트/다크 WCAG AA 23/23 통과')],
      ['c2', L('Sao chép gói độc lập studio-ds bằng scaffold.mjs (không import chéo)', 'Standalone studio-ds kit copied with scaffold.mjs (no cross-imports)', 'scaffold.mjs로 독립형 studio-ds 복사 (앱 간 import 금지)')],
      ['c3', L('Header đúng 4 công cụ, 4 bậc cao 76/68/65/59px, không nhồi nút ngoài quy chuẩn', 'Header has exactly 4 tools and the 76/68/65/59px heights, with no extra buttons', '헤더는 도구 4개와 높이 76/68/65/59px 준수, 규정 외 버튼 없음')],
      ['c4', L('Select có ::picker-icon { display: none } (1 mũi tên trên Chrome 152+)', 'Select has ::picker-icon { display: none } (one arrow on Chrome 152+)', 'select에 ::picker-icon { display: none } 적용 (Chrome 152+에서 화살표 하나)')],
      ['c5', L('Panel số liệu dùng 11.5cqi cho VND dài, cấm dùng 0 thay —, đủ 6 mẫu biểu đồ', 'Data panels use 11.5cqi for long VND amounts, never 0 in place of —, all 6 chart types present', '데이터 패널은 긴 VND 금액에 11.5cqi 적용, 없는 데이터는 0 대신 ‘—’ 표시, 차트 6종 모두 포함')],
      ['c6', L('Lịch hỗ trợ 5 chế độ (Ngày/Tuần/Tháng/Quý/Năm), giữ trạng thái khi đổi view', 'Calendar has 5 views (Day/Week/Month/Quarter/Year) and keeps its state when you switch', '캘린더 5가지 보기(일/주/월/분기/년) 지원, 보기를 바꿔도 상태 유지')],
      ['c7', L('Chạy node design-system/scripts/audit-app.mjs <URL> đạt 0 lỗi', 'node design-system/scripts/audit-app.mjs <URL> reports 0 errors', 'node design-system/scripts/audit-app.mjs <URL> 실행 결과 오류 0건')],
    ]

    stage.innerHTML = `
      <div class="ds-page-head"><h1>${L('Đa Ngôn Ngữ (VI/EN/KO), CLI Khởi Tạo &amp; Checklist QA', 'Languages (VI/EN/KO), setup CLI &amp; QA checklist', '다국어(VI/EN/KO), 새 앱 생성 CLI, QA 체크리스트')}</h1></div>
      <section class="ds-card">
        <div class="ds-card-head">
          <h2>${L('Bộ lệnh CLI khởi tạo App mới không lệch chuẩn', 'Commands to start a new app that follows the standard', '새 앱을 표준에 맞게 시작하는 명령어')}</h2>
          <button type="button" class="ds-btn ds-btn--primary" id="scCopyCli">${ico('copy', 14)}${L('Sao chép lệnh', 'Copy commands', '명령어 복사')}</button>
        </div>
        <pre class="sc-code">${esc(cli)}</pre>
      </section>
      <section class="ds-card">
        <div class="ds-card-head"><h2>${L(`Checklist nghiệm thu Studio ${VER}`, `Studio ${VER} acceptance checklist`, `Studio ${VER} 검수 체크리스트`)}</h2><button type="button" class="ds-btn ds-btn--ghost" id="scResetChecks">Reset</button></div>
        <div>
          ${items.map(([id, text]) => `<label class="sc-checklist-item${state.checks[id] ? ' is-done' : ''}"><input type="checkbox" class="ds-checkbox" data-chk="${id}" ${state.checks[id] ? 'checked' : ''} /><span>${esc(text)}</span></label>`).join('')}
        </div>
      </section>
      <section class="ds-card">
        <div class="ds-card-head">
          <h2>${L(`Từ điển ${Object.keys(i18n.strings).length} chuỗi chung VI / EN / KO`, `Dictionary: ${Object.keys(i18n.strings).length} shared VI / EN / KO strings`, `공통 문구 사전 VI / EN / KO ${Object.keys(i18n.strings).length}개`)}</h2>
          <label class="ds-search-box" style="width:240px">${ico('search', 15)}<input id="scI18nSearch" type="search" value="${esc(state.i18nQuery)}" placeholder="${L('Lọc chuỗi…', 'Filter strings…', '문구 검색…')}" /></label>
        </div>
        <div class="ds-table-scroll" style="max-height:360px">
          <table class="ds-table">
            <thead><tr><th>Key</th><th>VI</th><th>EN</th><th>KO</th></tr></thead>
            <tbody>${entries.map(([k, v]) => `<tr><td><code>${esc(k)}</code></td><td>${esc(v.vi)}</td><td>${esc(v.en)}</td><td>${esc(v.ko)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </section>`

    $('scCopyCli').addEventListener('click', () => copyText(cli, 'CLI Commands'))
    $('scResetChecks').addEventListener('click', () => { state.checks = {}; try { localStorage.removeItem('studio2.checklist') } catch {} renderSection() })
    stage.querySelectorAll('[data-chk]').forEach((cb) => cb.addEventListener('change', () => {
      state.checks[cb.dataset.chk] = cb.checked
      try { localStorage.setItem('studio2.checklist', JSON.stringify(state.checks)) } catch {}
      renderSection()
    }))
    const inp = $('scI18nSearch')
    inp.addEventListener('input', (e) => {
      state.i18nQuery = e.target.value; renderSection()
      const n = $('scI18nSearch'); n?.focus(); n?.setSelectionRange(n.value.length, n.value.length)
    })
  }

  function renderSection() {
    const stage = $('scStage')
    if (state.section === 'overview') renderOverview(stage)
    else if (state.section === 'colors') renderColors(stage)
    else if (state.section === 'marks') renderMarks(stage)
    else if (state.section === 'type') renderType(stage)
    else if (state.section === 'shell') renderShell(stage)
    else if (state.section === 'panels') renderPanels(stage)
    else if (state.section === 'charts') renderCharts(stage)
    else if (state.section === 'calendar') renderCalendarSpec(stage)
    else if (state.section === 'components') renderComponents(stage)
    else if (state.section === 'agent') renderAgentSpec(stage)
    else renderI18nAndAdopt(stage)
  }

  function openSearch() {
    const dlg = $('scSearchDialog'), opener = document.activeElement
    dlg.innerHTML = `<div class="ds-dialog-inner">
      <div class="ds-dialog-head"><h2 id="scSearchTitle">${L(`Tìm trong Design System ${VER}`, `Search Design System ${VER}`, `Design System ${VER} 검색`)}</h2><button type="button" class="ds-icon-btn" data-sclose aria-label="${L('Đóng', 'Close', '닫기')}">${ico('x', 16)}</button></div>
      <div class="ds-dialog-body"><input class="ds-input" type="search" data-focus placeholder="${L('Nhập: header, biểu đồ, lịch, KPI, select…', 'Try: header, charts, calendar, KPI, select…', '입력: 헤더, 차트, 캘린더, KPI, select…')}" /><div id="scSearchList" style="display:flex;flex-direction:column;gap:4px"></div></div>
    </div>`
    const renderMatches = (q = '') => {
      const list = dlg.querySelector('#scSearchList')
      const m = SECTIONS.filter((s) => `${s.vi} ${s.en} ${s.ko}`.toLowerCase().includes(q.toLowerCase()))
      list.innerHTML = m.map((s) => `<button type="button" class="ds-nav-item" data-sjump="${s.id}"><span>${esc(s[state.lang])}</span></button>`).join('')
      list.querySelectorAll('[data-sjump]').forEach((b) => b.addEventListener('click', () => { dlg.close(); state.section = b.dataset.sjump; render() }))
    }
    dlg.querySelector('[data-sclose]').addEventListener('click', () => dlg.close())
    const inp = dlg.querySelector('input')
    inp.addEventListener('input', () => renderMatches(inp.value))
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') dlg.querySelector('[data-sjump]')?.click() })
    const onClick = (e) => { if (e.target === dlg) dlg.close() }
    const onClose = () => { dlg.removeEventListener('click', onClick); dlg.removeEventListener('close', onClose); opener?.focus() }
    dlg.addEventListener('click', onClick); dlg.addEventListener('close', onClose)
    renderMatches(''); dlg.showModal(); inp.focus()
  }

  function render() { syncChrome(); renderSection() }

  $('scMenuBtn').addEventListener('click', () => { state.drawerOpen = !state.drawerOpen; render() })
  $('scScrim').addEventListener('click', () => { state.drawerOpen = false; render(); $('scMenuBtn').focus() })
  $('scFoldBtn').addEventListener('click', () => { state.collapsed = !state.collapsed; render() })
  $('scWordmark').addEventListener('click', () => { state.section = 'overview'; render() })
  $('scFinder').addEventListener('click', openSearch)
  $('scLangBtn').addEventListener('click', () => { state.lang = i18n.cycle[state.lang] || 'vi'; render() })
  $('scThemeBtn').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; render() })
  $('scBrandSeg').innerHTML = Object.entries(tokens.brands).map(([k, b]) => `<button type="button" class="ds-seg-btn" data-sc-brand="${k}" title="${esc(b.name)}">${esc(b.badge)}</button>`).join('')
  document.querySelectorAll('[data-sc-brand]').forEach((b) => b.addEventListener('click', () => {
    state.brand = b.dataset.scBrand; state.customApplied = false; render()
  }))

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
      e.preventDefault(); openSearch()
    } else if (e.key === 'Escape' && state.drawerOpen && !document.querySelector('dialog[open]')) {
      e.preventDefault(); state.drawerOpen = false; render(); $('scMenuBtn').focus()
    }
  })

  window.__SHOWCASE_API__ = {
    setSection: (id) => { state.section = id; render() },
    setBrand: (b) => { state.brand = b; state.customApplied = false; render() },
    setTheme: (th) => { state.theme = th; render() },
    setLang: (l) => { state.lang = l; render() },
    getSections: () => SECTIONS.map((s) => s.id),
  }

  render()
})()
