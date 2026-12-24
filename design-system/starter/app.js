/* SynergyOne Studio Design System 2.0 — Zero-Drift Reference Starter App
 * Runs offline via file:// and over HTTP with zero runtime dependencies.
 * Demonstrates every Studio 2.0 shell, component, page pattern, AI Agent & a11y invariant.
 */
(function () {
  const DS = window.__SYNERGYONE_DS__
  if (!DS) return
  const STRINGS = DS.i18n.strings
  const BRANDS = DS.tokens.brands

  // Inline Lucide-compatible 24x24 SVG paths (stroke-width 1.75)
  const SVG_PATHS = {
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    panelLeft: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    panelRight: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    arrowDownRight: '<path d="m7 7 10 10"/><path d="M17 7v10H7"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    table: '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
    sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
    bookOpen: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    chevronsUpDown: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    alertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    searchX: '<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    monitorCheck: '<path d="m9 10 2 2 4-4"/><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    squarePen: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
    history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    maximize2: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
    minimize2: '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/>',
    paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    command: '<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>',
    square: '<rect width="14" height="14" x="5" y="5" rx="2"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    arrowUpDown: '<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
  }

  function icon(name, size = 16) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG_PATHS[name] || ''}</svg>`
  }

  function esc(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
  }

  // State
  const state = {
    appDisplay: 'SynergyOne Starter',
    lang: 'vi',
    theme: 'light',
    brand: 'pro',
    route: 'dashboard',
    collapsed: false,
    drawerOpen: false,
    notifOpen: false,
    // Period
    year: 2026,
    month: 11, // Dec (0-based)
    periodPreset: 'thisMonth',
    // Queue filters
    queueSearch: '',
    queueGroup: 'all',
    queueItems: [
      { id: 'Q-101', title: ['Duyệt ngân sách chiến dịch Tết 2027 · BBIA', 'Approve the Tet 2027 campaign budget · BBIA', '2027 설 캠페인 예산 승인 · BBIA'], source: ['Ngân sách', 'Budget', '예산'], owner: 'Minh Anh', group: 'overdue', due: ['20/12', 'Dec 20', '12.20'], late: true, tone: 'danger', done: false },
      { id: 'Q-102', title: ['Chốt lịch quay KV Look 03 · hince Glow', 'Lock the KV Look 03 shoot date · hince Glow', 'KV Look 03 촬영 일정 확정 · hince Glow'], source: ['Sản xuất', 'Production', '제작'], owner: 'Thu Hà', group: 'today', due: ['22/12', 'Dec 22', '12.22'], late: false, tone: 'warning', done: false },
      { id: 'Q-103', title: ['Phản hồi khiếu nại đơn #SO-88412 sắp chạm SLA', 'Reply to the complaint on order #SO-88412, SLA due soon', '주문 #SO-88412 클레임 답변, SLA 임박'], source: ['CSKH', 'Customer care', '고객 지원'], owner: 'Bảo Ngọc', group: 'approval', due: ['22/12 · 17:00', 'Dec 22 · 17:00', '12.22 · 17:00'], late: false, tone: 'info', done: false },
      { id: 'Q-104', title: ['Cập nhật lại SKU tồn kho Shopee trước Flash Sale', 'Update Shopee stock by SKU before the flash sale', '플래시 세일 전 Shopee 재고 SKU 업데이트'], source: ['Kho & SKU', 'Stock & SKUs', '재고 · SKU'], owner: 'Lan Chi', group: 'fix', due: ['23/12', 'Dec 23', '12.23'], late: false, tone: 'warning', done: false },
      { id: 'Q-105', title: ['Xác nhận kịch bản Live Ads khung giờ 20:00', 'Confirm the script for the 20:00 Live Ads slot', '20:00 Live Ads 대본 확인'], source: ['Quảng cáo', 'Ads', '광고'], owner: 'Quốc Bảo', group: 'approval', due: ['24/12', 'Dec 24', '12.24'], late: false, tone: 'info', done: false },
    ],
    // Calendar state
    calView: 'month',
    calLayer: 'all',
    calFiltersOpen: false,
    calBrandFilter: '',
    calStatusFilter: '',
    calSearch: '',
    calSelectedDay: 22,
    calEvents: [
      { id: 'E-1', day: 4, title: ['Chốt brief BBIA Q1', 'Lock the BBIA Q1 brief', 'BBIA 1분기 브리프 확정'], layer: 'ops', brand: 'BBIA', status: 'done' },
      { id: 'E-2', day: 12, title: ['Mega Sale 12.12 Shopee', 'Shopee 12.12 Mega Sale', 'Shopee 12.12 메가 세일'], layer: 'campaign', brand: 'BBIA', status: 'active' },
      { id: 'E-3', day: 15, title: 'Shooting hince Studio B2', layer: 'shoot', brand: 'hince', status: 'active' },
      { id: 'E-4', day: 22, title: ['Review KPI Tuần 4', 'Week 4 KPI review', '4주차 KPI 리뷰'], layer: 'review', brand: 'hince', status: 'active' },
      { id: 'E-5', day: 22, title: 'Livestream BBIA Glow', layer: 'campaign', brand: 'BBIA', status: 'active' },
      { id: 'E-6', day: 22, title: ['Họp đồng bộ Design System', 'Design System sync', 'Design System 싱크 회의'], layer: 'ops', brand: 'LIPHIP', status: 'pending' },
      { id: 'E-7', day: 25, title: 'Christmas Flash Campaign', layer: 'campaign', brand: 'LIPHIP', status: 'pending' },
      { id: 'E-8', day: 29, title: ['Chốt sổ tháng 12', 'Close the December books', '12월 장부 마감'], layer: 'review', brand: 'BBIA', status: 'pending' },
    ],
    // Records page state
    recSearch: '',
    recBrand: '',
    recStatus: '',
    recFiltersOpen: false,
    recEmptyDemo: 'normal', // normal | empty | nomatch | denied
    recSort: { col: 'revenue', dir: 'desc' },
    recPage: 1,
    records: [
      { code: 'BB-GLW-01', name: 'BBIA Glow Lip Tint #01', brand: 'BBIA', channel: 'Shopee', status: 'active', revenue: 1245000000, roas: 4.8 },
      { code: 'HN-BAL-04', name: 'hince True Dimension Balm', brand: 'hince', channel: 'TikTok Shop', status: 'active', revenue: 842500000, roas: 5.2 },
      { code: 'LP-MAT-09', name: 'LIPHIP Longlasting Tint #09', brand: 'LIPHIP', channel: 'Shopee', status: 'review', revenue: 363300000, roas: 3.1 },
      { code: 'BB-VEL-12', name: 'BBIA Last Velvet Tint #12', brand: 'BBIA', channel: 'Website', status: 'paused', revenue: 215000000, roas: 2.4 },
      { code: 'HN-DEW-02', name: 'hince Mood Enhancer Liquid', brand: 'hince', channel: 'Shopee', status: 'active', revenue: 518900000, roas: 4.5 },
    ],
    // Control Center state
    ccSection: 'general',
    ccSearch: '',
    ccSaved: { autoSave: true, strictAudit: true, aiEnabled: true, aiDefaultMode: 'ask', digestHour: '09:00' },
    ccDraft: { autoSave: true, strictAudit: true, aiEnabled: true, aiDefaultMode: 'ask', digestHour: '09:00' },
    // AI Agent state
    agentMode: 'closed', // closed | side | full
    agentScope: 'page',
    agentPowerByScope: { page: true, workspace: false },
    agentChatMode: 'ask',
    agentBusy: false,
    agentHistoryOpen: false,
    agentContextOpen: false,
    agentCommandOpen: false,
    agentThreads: [
      { id: 't1', title: ['Tóm tắt chỉ số tháng 12', 'December metrics summary', '12월 지표 요약'], messages: [] },
      { id: 't2', title: ['Kiểm tra các việc quá hạn', 'Check overdue items', '기한 지난 작업 확인'], messages: [] },
    ],
    agentActiveThread: 't1',
    agentDraft: '',
    agentTimer: null,
    // Notifications read IDs
    notifRead: [],
    toastTimer: null,
  }

  // Load persisted preferences safely
  try {
    const savedLang = new URLSearchParams(location.search).get('lang') ?? localStorage.getItem('starter.lang')
    if (['vi', 'en', 'ko'].includes(savedLang)) state.lang = savedLang
    const savedTheme = localStorage.getItem('starter.theme')
    if (['light', 'dark'].includes(savedTheme)) state.theme = savedTheme
    const savedBrand = localStorage.getItem('starter.brand')
    if (BRANDS[savedBrand]) state.brand = savedBrand
    const savedNotif = JSON.parse(localStorage.getItem('starter.notif.read') || '[]')
    if (Array.isArray(savedNotif)) state.notifRead = savedNotif
  } catch {}

  const t = (key, vars = {}) => {
    const entry = STRINGS[key]
    let out = entry ? (entry[state.lang] ?? entry.vi ?? entry.en ?? key) : key
    for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v))
    return out
  }

  const L = (vi, en, ko) => (state.lang === 'en' ? en : state.lang === 'ko' ? ko : vi)
  const tx = (v) => (Array.isArray(v) ? L(...v) : v) // sample text is [vi, en, ko], what people type is plain text

  function formatMonth(y, m0) {
    const m = m0 + 1
    if (state.lang === 'ko') return `${y}년 ${m}월`
    if (state.lang === 'en') {
      const names = ['January','February','March','April','May','June','July','August','September','October','November','December']
      return `${names[m0]} ${y}`
    }
    return `Tháng ${m} ${y}`
  }

  function formatVnd(n) {
    return Number(n).toLocaleString(L('vi-VN', 'en-US', 'ko-KR')) + ' ₫'
  }

  function pageLabel(route) {
    const map = {
      dashboard: t('nav.overview'),
      queue: t('nav.actionItems'),
      calendar: t('nav.calendar'),
      records: L('Danh sách & Bộ lọc', 'Records & Filters', '목록 및 필터'),
      control: t('nav.controlCenter'),
      user: t('nav.userSettings'),
    }
    return map[route] || t('nav.overview')
  }

  // DOM refs
  const $ = (id) => document.getElementById(id)
  const appEl = $('app')
  const menuBtn = $('menuBtn')
  const foldBtn = $('foldBtn')
  const finderBtn = $('finderBtn')
  const bellBtn = $('bellBtn')
  const notifPanel = $('notifPanel')
  const langBtn = $('langBtn')
  const themeBtn = $('themeBtn')
  const agentBtn = $('agentBtn')
  const agentMascot = $('agentMascot')
  const mrPanel = $('mrPanel')
  const stageContent = $('stageContent')

  // Auto-hide scrollbars (900ms capture+passive)
  const scrollTimers = new WeakMap()
  window.addEventListener('scroll', (e) => {
    const target = e.target === document || e.target === window ? document.documentElement : e.target
    if (!target || !target.classList) return
    target.classList.add('is-scrolling')
    clearTimeout(scrollTimers.get(target))
    scrollTimers.set(target, setTimeout(() => target.classList.remove('is-scrolling'), 900))
  }, { capture: true, passive: true })

  // Mascot hover animation (mouse only, respects prefers-reduced-motion)
  let mascotTimer = null
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  function syncMascot() {
    if (state.agentBusy && !reducedMotion()) {
      agentMascot.src = '../assets/mascot/mr-one-thinking.webp'
      agentMascot.dataset.motion = 'thinking'
    } else {
      agentMascot.src = '../assets/mascot/mr-one.png'
      agentMascot.dataset.motion = 'idle'
    }
  }
  agentBtn.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || state.agentBusy || reducedMotion()) return
    clearTimeout(mascotTimer)
    agentMascot.src = `../assets/mascot/mr-one-hover.webp?play=${Date.now()}`
    agentMascot.dataset.motion = 'hover'
    mascotTimer = setTimeout(() => { if (!state.agentBusy) syncMascot() }, 1050)
  })

  // Toast
  function showToast(msg, kind = 'info') {
    clearTimeout(state.toastTimer)
    const slot = $('toastSlot')
    const isErr = kind === 'error'
    slot.innerHTML = `<div class="ds-toast${isErr ? ' is-error' : ''}" role="${isErr ? 'alert' : 'status'}">${icon(isErr ? 'alertCircle' : 'check', 16)}<span>${esc(msg)}</span>${isErr ? `<button type="button" class="ds-toast-close" aria-label="${esc(t('action.close'))}">${icon('x', 14)}</button>` : ''}</div>`
    const closeBtn = slot.querySelector('.ds-toast-close')
    if (closeBtn) closeBtn.addEventListener('click', () => { slot.innerHTML = '' })
    state.toastTimer = setTimeout(() => { slot.innerHTML = '' }, isErr ? 6000 : 4000)
  }

  // Native Dialog Helper
  function openDialog(dialogEl, renderFn) {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    renderFn(dialogEl)
    const cleanup = () => {
      dialogEl.removeEventListener('cancel', onCancel)
      dialogEl.removeEventListener('click', onBackdrop)
      dialogEl.removeEventListener('close', cleanup)
      if (opener && opener.isConnected && !document.querySelector('dialog[open]')) opener.focus()
    }
    const onCancel = (e) => { e.preventDefault(); dialogEl.close() }
    const onBackdrop = (e) => { if (e.target === dialogEl) dialogEl.close() }
    dialogEl.addEventListener('cancel', onCancel)
    dialogEl.addEventListener('click', onBackdrop)
    dialogEl.addEventListener('close', cleanup)
    if (!dialogEl.open) dialogEl.showModal()
    const target = dialogEl.querySelector('[data-focus]') || dialogEl.querySelector('.ds-dialog-body :is(input,select,textarea)') || dialogEl.querySelector('button')
    if (target instanceof HTMLElement) target.focus()
  }

  // Apply theme, brand, language to <html>
  function syncRootAttrs() {
    const root = document.documentElement
    root.lang = state.lang
    root.dataset.theme = state.theme
    root.dataset.brand = state.brand
    const brandObj = BRANDS[state.brand] || BRANDS.pro
    const logoPath = '../' + brandObj.logo
    $('brandLogo').src = logoPath
    $('foldLogo').src = logoPath
    $('appBadge').textContent = brandObj.badge
    state.appDisplay = brandObj.name
    const currentName = state.agentMode === 'full' ? t('agent.name') : pageLabel(state.route)
    document.title = `${currentName} · ${state.appDisplay}`
  }

  function renderHeader() {
    const currentName = state.agentMode === 'full' ? t('agent.name') : pageLabel(state.route)
    menuBtn.innerHTML = icon('menu', 17)
    menuBtn.setAttribute('aria-label', t('header.openMenu'))
    menuBtn.setAttribute('title', t('header.openMenu'))
    menuBtn.setAttribute('aria-expanded', String(state.drawerOpen))

    foldBtn.querySelector('.ds-fold-icon').innerHTML = icon('panelLeft', 17)
    const foldTitle = state.collapsed ? t('header.expandSidebar') : t('header.collapseSidebar')
    foldBtn.setAttribute('aria-label', foldTitle)
    foldBtn.setAttribute('title', foldTitle)
    foldBtn.setAttribute('aria-expanded', String(!state.collapsed))

    $('finderChip').textContent = currentName
    $('finderSearchIcon').innerHTML = icon('search', 16)
    $('finderPlaceholder').textContent = L('Tìm trang, công việc, cài đặt…', 'Search pages, tasks, settings…', '페이지, 작업, 설정 검색…')
    $('finderGoIcon').innerHTML = icon('arrowUp', 18)
    finderBtn.setAttribute('aria-label', t('header.search'))

    // Bell
    const unread = state.queueItems.filter((x) => !x.done && !state.notifRead.includes(x.id)).length
    bellBtn.innerHTML = icon('bell', 15) + (unread > 0 ? '<span class="ds-bell-dot" aria-hidden="true"></span>' : '')
    bellBtn.setAttribute('aria-expanded', String(state.notifOpen))
    bellBtn.setAttribute('title', t('notif.title'))
    bellBtn.setAttribute('aria-label', unread > 0 ? `${t('notif.title')} · ${unread}` : t('notif.title'))

    // Lang 1-click button
    langBtn.textContent = DS.i18n.languageNames[state.lang].code
    langBtn.setAttribute('title', t('header.langButtonTitle'))
    langBtn.setAttribute('aria-label', t('header.langButtonTitle'))

    // Theme button
    const themeLabel = state.theme === 'dark' ? t('header.switchToLight') : t('header.switchToDark')
    themeBtn.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 15)
    themeBtn.setAttribute('title', themeLabel)
    themeBtn.setAttribute('aria-label', themeLabel)

    // AI Agent launcher
    agentBtn.setAttribute('aria-expanded', String(state.agentMode !== 'closed'))
    if (state.agentMode !== 'closed') agentBtn.setAttribute('aria-controls', 'mrPanel')
    else agentBtn.removeAttribute('aria-controls')
    agentBtn.setAttribute('aria-label', t('agent.tooltip'))
    agentBtn.setAttribute('title', t('agent.tooltip'))
    syncMascot()
  }

  function renderNotifications() {
    notifPanel.setAttribute('aria-label', t('notif.title'))
    notifPanel.hidden = !state.notifOpen
    if (!state.notifOpen) return
    const items = state.queueItems.filter((x) => !x.done)
    const unread = items.filter((x) => !state.notifRead.includes(x.id))
    const read = items.filter((x) => state.notifRead.includes(x.id))
    const rows = [...unread, ...read].slice(0, 8)

    notifPanel.innerHTML = `
      <div class="ds-notif-head">
        <span class="ds-notif-title">${esc(t('notif.title'))}</span>
        ${unread.length ? `<em class="ds-notif-count">${unread.length}</em>` : ''}
        <button type="button" class="ds-link" data-mark-all ${unread.length ? '' : 'disabled'}>${esc(t('notif.markAllRead'))}</button>
      </div>
      <div class="ds-notif-list">
        ${rows.length ? rows.map((r) => {
          const isUnread = !state.notifRead.includes(r.id)
          const markIcon = r.tone === 'danger' ? 'alertCircle' : r.tone === 'warning' ? 'alertTriangle' : 'clock'
          return `<button type="button" class="ds-notif-row${isUnread ? ' is-unread' : ''}" data-notif-id="${esc(r.id)}">
            <span class="ds-notif-mark is-${esc(r.tone)}">${icon(markIcon, 16)}</span>
            <span class="ds-notif-body">
              <span class="ds-notif-row-title">${esc(tx(r.title))}</span>
              <span class="ds-notif-row-meta">${esc(tx(r.source))} · ${esc(tx(r.due))}</span>
            </span>
            ${isUnread ? '<span class="ds-notif-unread-dot" aria-hidden="true"></span>' : ''}
          </button>`
        }).join('') : `<div class="ds-empty" style="min-height:110px">${icon('bell', 22)}<span class="ds-empty-desc">${esc(t('notif.empty'))}</span></div>`}
      </div>
      <div class="ds-notif-foot">
        <button type="button" class="ds-link" data-view-all>${esc(t('notif.viewAll'))}${icon('chevronRight', 13)}</button>
      </div>`

    notifPanel.querySelector('[data-mark-all]')?.addEventListener('click', () => {
      state.notifRead = [...new Set([...state.notifRead, ...items.map((x) => x.id)])].slice(-300)
      try { localStorage.setItem('starter.notif.read', JSON.stringify(state.notifRead)) } catch {}
      renderAll()
    })
    notifPanel.querySelectorAll('[data-notif-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.notifId
        if (!state.notifRead.includes(id)) state.notifRead.push(id)
        try { localStorage.setItem('starter.notif.read', JSON.stringify(state.notifRead.slice(-300))) } catch {}
        state.notifOpen = false
        navigate('queue')
      })
    })
    notifPanel.querySelector('[data-view-all]')?.addEventListener('click', () => {
      state.notifOpen = false
      navigate('queue')
    })
  }

  function renderSidebar() {
    const activeCount = state.queueItems.filter((x) => !x.done).length
    const isFull = state.agentMode === 'full'

    $('navScroll').innerHTML = `
      <div class="ds-nav-group">
        <span class="ds-nav-cap">${esc(t('nav.workspace'))}</span>
        <button type="button" class="ds-nav-item" data-route="dashboard" ${!isFull && state.route === 'dashboard' ? 'aria-current="page"' : ''} title="${esc(t('nav.overview'))}">
          ${icon('dashboard', 17)}<span class="ds-nav-label">${esc(t('nav.overview'))}</span>
        </button>
        <button type="button" class="ds-nav-item" data-route="queue" ${!isFull && state.route === 'queue' ? 'aria-current="page"' : ''} title="${esc(t('nav.actionItems'))}">
          ${icon('inbox', 17)}<span class="ds-nav-label">${esc(t('nav.actionItems'))}</span>
          ${activeCount ? `<em class="ds-nav-badge">${activeCount}</em>` : ''}
        </button>
        <button type="button" class="ds-nav-item" data-route="calendar" ${!isFull && state.route === 'calendar' ? 'aria-current="page"' : ''} title="${esc(t('nav.calendar'))}">
          ${icon('calendar', 17)}<span class="ds-nav-label">${esc(t('nav.calendar'))}</span>
        </button>
      </div>
      <div class="ds-nav-group">
        <span class="ds-nav-cap">${esc(L('Nghiệp vụ', 'Domain', '업무'))}</span>
        <button type="button" class="ds-nav-item" data-route="records" ${!isFull && state.route === 'records' ? 'aria-current="page"' : ''} title="${esc(pageLabel('records'))}">
          ${icon('table', 17)}<span class="ds-nav-label">${esc(pageLabel('records'))}</span>
        </button>
      </div>`

    $('sidebarNav').setAttribute('aria-label', L('Điều hướng chính', 'Main navigation', '주요 메뉴'))
    $('navSystem').setAttribute('aria-label', t('nav.system'))
    $('navSystem').innerHTML = `
      <div class="ds-nav-group">
        <span class="ds-nav-cap">${esc(t('nav.system'))}</span>
        <button type="button" class="ds-nav-item" data-route="control" ${!isFull && state.route === 'control' ? 'aria-current="page"' : ''} title="${esc(t('nav.controlCenter'))}">
          ${icon('sliders', 17)}<span class="ds-nav-label">${esc(t('nav.controlCenter'))}</span>
        </button>
        <button type="button" class="ds-nav-item" data-tool="agent" ${isFull ? 'aria-current="page"' : ''} title="${esc(t('agent.name'))}">
          <img class="ds-nav-mascot" src="../assets/mascot/mr-one.png" alt="" /><span class="ds-nav-label">${esc(t('agent.name'))}</span>
        </button>
        <button type="button" class="ds-nav-item" data-tool="guide" aria-haspopup="dialog" title="${esc(t('nav.manual'))}">
          ${icon('bookOpen', 17)}<span class="ds-nav-label">${esc(t('nav.manual'))}</span>
        </button>
      </div>`

    $('userBtn').setAttribute('aria-current', !isFull && state.route === 'user' ? 'page' : 'false')
    if (isFull || state.route !== 'user') $('userBtn').removeAttribute('aria-current')
    $('userChevron').innerHTML = icon('chevronsUpDown', 14)

    $('sidebarNav').querySelectorAll('[data-route]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.agentMode === 'full') state.agentMode = 'side'
        state.drawerOpen = false
        navigate(b.dataset.route)
      })
    })
    $('sidebarNav').querySelector('[data-tool="agent"]')?.addEventListener('click', () => {
      state.drawerOpen = false
      state.agentMode = 'full'
      state.agentContextOpen = window.innerWidth > 1020
      renderAll()
      focusAgentTarget()
    })
    $('sidebarNav').querySelector('[data-tool="guide"]')?.addEventListener('click', () => {
      state.drawerOpen = false
      renderAll()
      openGuideDialog()
    })
  }

  function renderFooter() {
    const dirty = Object.keys(state.ccSaved).some((k) => state.ccSaved[k] !== state.ccDraft[k])
    $('footMode').textContent = t('status.local')
    $('footSampleBtn').textContent = t('status.sampleData')
    $('footSaveWrap').innerHTML = dirty
      ? `<span class="ds-footer-unsaved" style="display:inline-flex;align-items:center;gap:4px">${icon('alertCircle', 13)}${esc(t('status.unsaved'))}</span>`
      : `${icon('monitorCheck', 13)}<span>${esc(t('status.saved'))}</span>`
  }

  // ==================== PAGE RENDERERS ====================
  function renderDashboard() {
    const periodHeading = formatMonth(state.year, state.month)
    const totalRev = state.records.reduce((sum, r) => sum + r.revenue, 0)
    const openTasks = state.queueItems.filter((x) => !x.done).length
    const presets = [
      ['thisMonth', t('period.thisMonth')],
      ['lastMonth', t('period.lastMonth')],
      ['last30Days', t('period.last30Days')],
      ['custom', t('period.custom')],
    ]

    stageContent.innerHTML = `
      <div class="ds-page-head">
        <div class="ds-period-nav">
          <button type="button" class="ds-icon-btn is-surface" data-prev-month aria-label="${esc(L('Tháng trước', 'Previous month', '이전 달'))}">${icon('chevronLeft', 16)}</button>
          <h1 class="ds-h1--period">${esc(periodHeading)}</h1>
          <button type="button" class="ds-icon-btn is-surface" data-next-month aria-label="${esc(L('Tháng sau', 'Next month', '다음 달'))}">${icon('chevronRight', 16)}</button>
        </div>
        <div class="ds-seg" role="group" aria-label="${esc(L('Chọn kỳ', 'Select period', '기간 선택'))}">
          ${presets.map(([id, lbl]) => `<button type="button" class="ds-seg-btn" data-preset="${id}" aria-pressed="${state.periodPreset === id}">${esc(lbl)}</button>`).join('')}
        </div>
      </div>

      <section class="ds-bento" aria-label="${esc(L('Chỉ số tổng quan', 'Overview KPIs', '개요 지표'))}">
        <div class="ds-kpi ds-kpi--currency">
          <span class="ds-kpi-name">${esc(L('Doanh thu thuần', 'Net revenue', '순매출'))}</span>
          <strong class="ds-kpi-value">${esc(formatVnd(totalRev))}</strong>
          <div class="ds-kpi-bottom"><span class="ds-delta ds-delta--pos">${icon('arrowUpRight', 13)}+14.8%</span><span>${esc(t('period.vsPrior'))}</span></div>
        </div>
        <div class="ds-kpi">
          <span class="ds-kpi-name">ROAS</span>
          <strong class="ds-kpi-value">4.62×</strong>
          <div class="ds-kpi-bottom"><span class="ds-delta ds-delta--pos">${icon('arrowUpRight', 13)}+0.4×</span><span>${esc(t('period.vsPrior'))}</span></div>
        </div>
        <div class="ds-kpi">
          <span class="ds-kpi-name">${esc(L('Việc đang mở', 'Open items', '진행 중 작업'))}</span>
          <strong class="ds-kpi-value">${openTasks}</strong>
          <div class="ds-kpi-bottom"><span class="ds-delta ds-delta--neg">${icon('arrowDownRight', 13)}1 ${esc(L('quá hạn', 'overdue', '지연'))}</span></div>
        </div>
        <div class="ds-kpi">
          <span class="ds-kpi-name">${esc(L('Tỷ lệ đạt SLA', 'SLA compliance', 'SLA 준수율'))}</span>
          <strong class="ds-kpi-value">96.4%</strong>
          <div class="ds-kpi-bottom"><span>${esc(t('period.noBaseline'))}</span></div>
        </div>
      </section>

      <div class="st-two-col">
        <section class="ds-card">
          <div class="ds-card-head">
            <h2>${esc(L('Hiệu suất theo dòng sản phẩm', 'Performance by product line', '제품 라인별 성과'))}</h2>
            <button type="button" class="ds-link" data-go-records>${esc(L('Xem tất cả', 'View all', '전체 보기'))}${icon('chevronRight', 13)}</button>
          </div>
          <div class="ds-table-scroll">
            <table class="ds-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>${esc(L('Thương hiệu', 'Brand', '브랜드'))}</th>
                  <th>${esc(L('Kênh', 'Channel', '채널'))}</th>
                  <th class="is-num">${esc(L('Doanh thu', 'Revenue', '매출'))}</th>
                  <th class="is-num">ROAS</th>
                </tr>
              </thead>
              <tbody>
                ${state.records.map((r) => `
                  <tr>
                    <td><strong>${esc(r.name)}</strong><div class="ds-meta">${esc(r.code)}</div></td>
                    <td><span class="ds-brand-mark"><img src="../assets/marks/brands/${r.brand.toLowerCase() === 'liphip' ? 'liphip.png' : r.brand.toLowerCase() + '.svg'}" alt="${esc(r.brand)}" /></span></td>
                    <td><span class="ds-channel-mark"><img src="../assets/marks/platforms/${r.channel === 'Shopee' ? 'shopee.png' : r.channel === 'TikTok Shop' ? 'tiktok.png' : 'wordpress.png'}" alt="" />${esc(r.channel)}</span></td>
                    <td class="is-num">${esc(formatVnd(r.revenue))}</td>
                    <td class="is-num">${r.roas.toFixed(1)}×</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="ds-card">
          <div class="ds-card-head">
            <h2>${esc(L('Cần chú ý ngay', 'Needs attention', '즉시 확인'))}</h2>
            <button type="button" class="ds-link" data-go-queue>${esc(t('nav.actionItems'))}${icon('chevronRight', 13)}</button>
          </div>
          <div>
            ${state.queueItems.filter((x) => !x.done).slice(0, 4).map((q) => `
              <div class="st-row">
                <div style="min-width:0">
                  <div class="ds-queue-title">${esc(tx(q.title))}</div>
                  <div class="ds-queue-meta">${esc(tx(q.source))} · ${esc(q.owner)}</div>
                </div>
                <span class="ds-badge ds-badge--${q.tone === 'danger' ? 'negative' : q.tone === 'warning' ? 'warning' : 'info'}">${esc(tx(q.due))}</span>
              </div>`).join('')}
          </div>
        </section>
      </div>`

    stageContent.querySelector('[data-prev-month]').addEventListener('click', () => {
      state.month--; if (state.month < 0) { state.month = 11; state.year-- }
      renderAll()
    })
    stageContent.querySelector('[data-next-month]').addEventListener('click', () => {
      state.month++; if (state.month > 11) { state.month = 0; state.year++ }
      renderAll()
    })
    stageContent.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => { state.periodPreset = b.dataset.preset; renderAll() })
    })
    stageContent.querySelector('[data-go-records]').addEventListener('click', () => navigate('records'))
    stageContent.querySelector('[data-go-queue]').addEventListener('click', () => navigate('queue'))
  }

  function renderQueue() {
    const active = state.queueItems.filter((x) => !x.done)
    const counts = {
      overdue: active.filter((x) => x.group === 'overdue').length,
      today: active.filter((x) => x.group === 'today').length,
      approval: active.filter((x) => x.group === 'approval').length,
      fix: active.filter((x) => x.group === 'fix').length,
    }
    const filtered = active.filter((x) => {
      if (state.queueGroup !== 'all' && x.group !== state.queueGroup) return false
      if (state.queueSearch && !(`${tx(x.title)} ${tx(x.source)} ${x.owner}`.toLowerCase().includes(state.queueSearch.toLowerCase()))) return false
      return true
    })

    const tiles = [
      ['overdue', L('Quá hạn', 'Overdue', '기한 초과'), counts.overdue, L('Cần xử lý ngay', 'Immediate action', '즉시 처리')],
      ['today', L('Đến hạn hôm nay', 'Due today', '오늘 마감'), counts.today, L('Trong ngày 22/12', 'Due Dec 22', '12월 22일 마감')],
      ['approval', L('Chờ duyệt', 'Pending approval', '승인 대기'), counts.approval, L('Đang chờ xác nhận', 'Awaiting sign-off', '승인 필요')],
      ['fix', L('Cần chỉnh sửa', 'Needs revision', '수정 필요'), counts.fix, L('Bổ sung dữ liệu', 'Update required', '보완 필요')],
    ]

    stageContent.innerHTML = `
      <div class="ds-page-head">
        <h1>${esc(t('nav.actionItems'))}</h1>
        <button type="button" class="ds-btn ds-btn--primary" data-open-create>${icon('plus', 15)}${esc(L('Tạo công việc', 'New item', '작업 추가'))}</button>
      </div>

      <div class="ds-filter-bar">
        <label class="ds-search-box">
          ${icon('search', 15)}
          <input id="queueSearchInput" type="search" value="${esc(state.queueSearch)}" placeholder="${esc(L('Tìm việc cần xử lý…', 'Search action items…', '작업 검색…'))}" aria-label="${esc(t('header.search'))}" />
        </label>
        ${(state.queueGroup !== 'all' || state.queueSearch) ? `<button type="button" class="ds-link ds-link--muted" data-clear-q>${icon('rotateCcw', 13)}${esc(t('filter.clear'))}</button>` : ''}
      </div>

      <section class="ds-bento ds-bento--interactive" role="group" aria-label="${esc(L('Lọc theo nhóm việc', 'Filter by status group', '상태별 필터'))}">
        ${tiles.map(([key, label, count, sub]) => `
          <button type="button" class="ds-kpi" data-q-group="${key}" aria-pressed="${state.queueGroup === key}">
            <span class="ds-kpi-name">${esc(label)}</span>
            <strong class="ds-kpi-value">${count}</strong>
            <span class="ds-kpi-bottom">${esc(sub)}</span>
          </button>`).join('')}
      </section>

      <div class="ds-queue-grid">
        <section class="ds-card">
          <div class="ds-card-head">
            <h2>${esc(L(`Cần xử lý (${filtered.length})`, `Needs action (${filtered.length})`, `처리 필요 (${filtered.length})`))}</h2>
          </div>
          ${filtered.length ? `<div class="ds-queue-list">
            ${filtered.map((q) => `
              <div class="ds-queue-row">
                <span class="ds-queue-mark is-${esc(q.tone)}" style="background:var(--ds-${q.tone === 'danger' ? 'negative' : q.tone === 'warning' ? 'warning' : 'info'}-bg);color:var(--ds-${q.tone === 'danger' ? 'negative' : q.tone === 'warning' ? 'warning' : 'info'})">${icon(q.tone === 'danger' ? 'alertCircle' : q.tone === 'warning' ? 'alertTriangle' : 'clock', 16)}</span>
                <div class="ds-queue-body">
                  <span class="ds-queue-title">${esc(tx(q.title))}</span>
                  <span class="ds-queue-meta">${esc(q.id)} · ${esc(tx(q.source))} · ${esc(q.owner)}</span>
                </div>
                <span class="ds-badge ds-badge--${q.tone === 'danger' ? 'negative' : q.tone === 'warning' ? 'warning' : 'info'}">${esc(tx(q.source))}</span>
                <time class="ds-queue-due${q.late ? ' is-late' : ''}">${esc(tx(q.due))}</time>
                <button type="button" class="ds-btn ds-btn--ghost" data-done-id="${esc(q.id)}" aria-label="${esc(L('Đánh dấu xong', 'Mark done', '완료 표시'))}">${icon('check', 15)}</button>
              </div>`).join('')}
          </div>` : `<div class="ds-empty">
            ${icon(active.length ? 'searchX' : 'inbox', 24)}
            <span class="ds-empty-title">${esc(active.length ? t('empty.noMatch') : t('empty.noData'))}</span>
            ${active.length ? `<button type="button" class="ds-btn" data-clear-q>${esc(t('filter.clear'))}</button>` : ''}
          </div>`}
        </section>

        <aside class="ds-card">
          <div class="ds-card-head"><h3>${esc(L('Tóm tắt hàng đợi', 'Queue summary', '대기열 요약'))}</h3></div>
          <div class="st-row"><span>${esc(L('Đang mở', 'Open', '진행 중'))}</span><strong>${active.length}</strong></div>
          <div class="st-row"><span>${esc(L('Đã hoàn thành', 'Completed', '완료됨'))}</span><strong>${state.queueItems.filter((x) => x.done).length}</strong></div>
          <div class="st-row"><span>${esc(L('Múi giờ chuẩn', 'Timezone', '시간대'))}</span><strong>GMT+7</strong></div>
        </aside>
      </div>`

    const searchInput = $('queueSearchInput')
    searchInput.addEventListener('input', (e) => {
      state.queueSearch = e.target.value
      renderQueue()
      const next = $('queueSearchInput')
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length) }
    })
    stageContent.querySelectorAll('[data-q-group]').forEach((b) => {
      b.addEventListener('click', () => {
        state.queueGroup = state.queueGroup === b.dataset.qGroup ? 'all' : b.dataset.qGroup
        renderQueue()
      })
    })
    stageContent.querySelectorAll('[data-clear-q]').forEach((b) => {
      b.addEventListener('click', () => { state.queueGroup = 'all'; state.queueSearch = ''; renderQueue() })
    })
    stageContent.querySelectorAll('[data-done-id]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = state.queueItems.find((x) => x.id === b.dataset.doneId)
        if (item) item.done = true
        showToast(L('Đã hoàn thành công việc', 'Marked item complete', '작업이 완료되었습니다'))
        renderAll()
      })
    })
    stageContent.querySelector('[data-open-create]').addEventListener('click', openCreateDialog)
  }

  function renderCalendar() {
    const views = [
      ['day', t('calendar.day')],
      ['week', t('calendar.week')],
      ['month', t('calendar.month')],
      ['quarter', t('calendar.quarter')],
      ['year', t('calendar.year')],
    ]
    const layers = [
      ['all', t('filter.all')],
      ['campaign', L('Chiến dịch', 'Campaign', '캠페인')],
      ['shoot', L('Lịch quay', 'Shooting', '촬영')],
      ['ops', L('Vận hành', 'Ops', '운영')],
      ['review', L('Rà soát', 'Review', '검토')],
    ]

    const statuses = [['active', L('Đang chạy', 'Running', '진행 중')], ['pending', L('Chờ xử lý', 'Pending', '대기 중')], ['done', L('Hoàn tất', 'Done', '완료')]]
    const layerName = Object.fromEntries(layers), statusName = Object.fromEntries(statuses)

    // The sample events all sit in December 2026 and "today" is the 22nd.
    const TODAY = new Date(2026, 11, 22)
    const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
    const daysIn = (y, m) => new Date(y, m + 1, 0).getDate()
    const weekdayOf = (d) => (d.getDay() + 6) % 7 // Monday = 0
    const { year, month } = state
    const cur = new Date(year, month, Math.min(state.calSelectedDay, daysIn(year, month)))
    const covers = { quarter: 3, year: 12 }[state.calView] ?? 1 // months in the period on screen
    const onDay = (ev, d) => +d === +new Date(2026, 11, ev.day)
    const isToday = (d) => +d === +TODAY
    const hasSamples = year === 2026 && Math.floor(month / covers) === Math.floor(11 / covers)

    const activeFilterCount = [state.calBrandFilter, state.calStatusFilter, state.calSearch].filter(Boolean).length
    const events = state.calEvents.filter((ev) => {
      if (!hasSamples) return false
      if (state.calLayer !== 'all' && ev.layer !== state.calLayer) return false
      if (state.calBrandFilter && ev.brand !== state.calBrandFilter) return false
      if (state.calStatusFilter && ev.status !== state.calStatusFilter) return false
      if (state.calSearch && !tx(ev.title).toLowerCase().includes(state.calSearch.toLowerCase())) return false
      return true
    })

    const weekdays = state.lang === 'en'
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : state.lang === 'ko'
        ? ['월', '화', '수', '목', '금', '토', '일']
        : ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

    const lead = weekdayOf(new Date(year, month, 1))
    const cells = Array.from({ length: Math.ceil((lead + daysIn(year, month)) / 7) * 7 }, (_, i) => new Date(year, month, 1 - lead + i))

    const selectedEvents = events.filter((ev) => onDay(ev, cur))
    const layerTone = {
      campaign: ['var(--ds-cat-1)', 'var(--ds-cat-1-bg)'],
      shoot: ['var(--ds-cat-4)', 'var(--ds-cat-4-bg)'],
      ops: ['var(--ds-cat-2)', 'var(--ds-cat-2-bg)'],
      review: ['var(--ds-cat-3)', 'var(--ds-cat-3-bg)'],
    }

    const calBody = () => {
      if (state.calView === 'day' || state.calView === 'week') {
        const cols = state.calView === 'day'
          ? [{ d: cur, lbl: `${weekdays[weekdayOf(cur)]} · ${cur.getDate()}` }]
          : weekdays.map((w, i) => { const d = addDays(cur, i - weekdayOf(cur)); return { d, lbl: `${w} · ${d.getDate()}` } })
        const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
        const tmpl = `56px repeat(${cols.length}, minmax(0, 1fr))`
        return `<div class="ds-hours-board">
          <div class="ds-hours-head" style="grid-template-columns:${tmpl}"><span class="ds-hours-gutter-lbl">GMT+7</span>${cols.map((c) => `<div class="ds-hours-col-head${isToday(c.d) ? ' is-today' : ''}">${c.lbl}</div>`).join('')}</div>
          <div class="ds-hours-scroll"><div class="ds-hours-grid" style="grid-template-columns:${tmpl}">
            <div class="ds-hour-labels">${hours.map((hr) => `<div class="ds-hour-label">${String(hr).padStart(2, '0')}:00</div>`).join('')}</div>
            ${cols.map((c) => `<div class="ds-hour-col">${hours.map(() => '<div class="ds-hour-slot"></div>').join('')}${isToday(c.d) ? '<div class="ds-now-line" style="top:196px"></div>' : ''}${events.filter((e) => onDay(e, c.d)).map((e, idx) => {
              const [fg, bg] = layerTone[e.layer] || ['var(--ds-accent-deep)', 'var(--ds-accent-soft)']
              return `<div class="ds-appointment" style="top:${(1 + idx * 2) * 74}px;height:110px;--ds-ev-fg:${fg};--ds-ev-bg:${bg}"><strong>${esc(tx(e.title))}</strong><small>${9 + idx * 2}:00 · ${esc(e.brand)}</small></div>`
            }).join('')}</div>`).join('')}
          </div></div>
        </div>`
      }
      if (state.calView === 'quarter' || state.calView === 'year') {
        const list = Array.from({ length: covers }, (_, i) => month - (month % covers) + i)
        return `<div class="ds-mini-grid${state.calView === 'year' ? ' ds-mini-grid--year' : ''}">
          ${list.map((m) => `<div class="ds-mini-month">
            <button type="button" class="ds-mini-head" data-cal-drill="${m}"><span>${esc(formatMonth(year, m))}</span><span class="ds-meta">${((m + 1) * 5) % 14 + 3}</span></button>
            <div class="ds-mini-days">${weekdays.map((w) => `<span class="ds-mini-wd">${w}</span>`).join('')}${Array.from({ length: daysIn(year, m) }, (_, i) => {
              const d = new Date(year, m, i + 1), n = i + 1
              const heat = isToday(d) ? 4 : ((n * 5 + m * 3) % 11 === 0 ? 3 : (n + m) % 5 === 0 ? 2 : (n + m) % 3 === 0 ? 1 : 0)
              return `<button type="button" class="ds-mini-day ds-heat-${heat}"${i ? '' : ` style="grid-column-start:${weekdayOf(d) + 1}"`} data-cal-day="${+d}">${n}</button>`
            }).join('')}</div>
          </div>`).join('')}
        </div>`
      }
      return `<div class="ds-cal-workspace">
        <div class="ds-month-board">
          <div class="ds-weekdays">${weekdays.map((w) => `<span>${w}</span>`).join('')}</div>
          <div class="ds-month-grid">
            ${cells.map((d) => {
              const dayEvs = events.filter((e) => onDay(e, d))
              return `<button type="button" class="ds-day-cell${d.getMonth() !== month ? ' is-outside' : ''}${isToday(d) ? ' is-today' : ''}${+d === +cur ? ' is-selected' : ''}" data-cal-day="${+d}">
                <span class="ds-day-num">${d.getDate()}</span>
                ${dayEvs.slice(0, 2).map((e) => {
                  const [fg, bg] = layerTone[e.layer] || ['var(--ds-accent-deep)', 'var(--ds-accent-soft)']
                  return `<span class="ds-cal-event" style="--ds-ev-fg:${fg};--ds-ev-bg:${bg}">${esc(tx(e.title))}</span>`
                }).join('')}
                ${dayEvs.length > 2 ? `<span class="ds-cal-more">+${dayEvs.length - 2} ${esc(L('mục', 'more', '더보기'))}</span>` : ''}
              </button>`
            }).join('')}
          </div>
        </div>
        <aside class="ds-day-panel">
          <h3>${esc(L(`Ngày ${cur.getDate()}/${month + 1}/${year}`, cur.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), `${formatMonth(year, month)} ${cur.getDate()}일`))}</h3>
          ${selectedEvents.length ? selectedEvents.map((e) => `
            <div class="st-row">
              <div><div class="ds-queue-title">${esc(tx(e.title))}</div><div class="ds-queue-meta">${esc(e.brand)} · ${esc(statusName[e.status])}</div></div>
              <span class="ds-badge ds-badge--accent">${esc(layerName[e.layer])}</span>
            </div>`).join('') : `<div class="ds-empty" style="min-height:120px">${icon('inbox', 22)}<span class="ds-empty-desc">${esc(t('empty.noData'))}</span></div>`}
        </aside>
      </div>`
    }

    stageContent.innerHTML = `
      <div class="ds-calendar-shell">
        <div class="ds-page-head">
          <div class="ds-period-nav">
            <button type="button" class="ds-icon-btn is-surface" data-cal-prev aria-label="Prev">${icon('chevronLeft', 16)}</button>
            <h1 class="ds-h1--period">${esc(covers === 3 ? L(`Quý ${Math.floor(month / 3) + 1} · ${year}`, `Q${Math.floor(month / 3) + 1} ${year}`, `${year}년 ${Math.floor(month / 3) + 1}분기`) : covers === 12 ? L(`Năm ${year}`, `${year}`, `${year}년`) : formatMonth(year, month))}</h1>
            <button type="button" class="ds-icon-btn is-surface" data-cal-next aria-label="Next">${icon('chevronRight', 16)}</button>
            <button type="button" class="ds-btn" data-cal-today>${esc(t('period.today'))}</button>
          </div>
          <div class="ds-cluster">
            <div class="ds-seg" role="group" aria-label="${esc(L('Chế độ xem lịch', 'Calendar view', '캘린더 보기'))}">
              ${views.map(([k, lbl]) => `<button type="button" class="ds-seg-btn" data-cal-view="${k}" aria-pressed="${state.calView === k}">${esc(lbl)}</button>`).join('')}
            </div>
            <button type="button" class="ds-btn ds-btn--primary" data-open-create>${icon('plus', 15)}${esc(L('Thêm lịch', 'Add event', '일정 추가'))}</button>
          </div>
        </div>

        <div class="ds-cal-bar">
          <div class="ds-cal-layers" role="group" aria-label="${esc(L('Lớp sự kiện', 'Event layers', '일정 유형'))}">
            ${layers.map(([k, lbl]) => `<button type="button" class="ds-layer-chip" data-cal-layer="${k}" aria-pressed="${state.calLayer === k}">${esc(lbl)}</button>`).join('')}
          </div>
          <div class="ds-cluster">
            <small class="ds-meta">${events.length} ${esc(L('mục', 'items', '항목'))}</small>
            ${(state.calView === 'quarter' || state.calView === 'year') ? '<span class="ds-density-key"><i class="ds-heat-0"></i><i class="ds-heat-1"></i><i class="ds-heat-2"></i><i class="ds-heat-3"></i><i class="ds-heat-4"></i></span>' : ''}
            <button type="button" class="ds-filter-trigger" data-cal-filter-toggle aria-expanded="${state.calFiltersOpen}" aria-controls="calInlineFilters" data-applied="${activeFilterCount > 0}">
              ${icon('sliders', 14)}<span>${esc(t('filter.toggle'))}${activeFilterCount ? ' · ' + activeFilterCount : ''}</span>
            </button>
          </div>
        </div>

        <div id="calInlineFilters" class="ds-inline-filters" ${state.calFiltersOpen ? '' : 'hidden'}>
          <select class="ds-select" data-cal-brand aria-label="Brand">
            <option value="">${esc(L('Mọi thương hiệu', 'All brands', '전체 브랜드'))}</option>
            ${['BBIA', 'hince', 'LIPHIP'].map((b) => `<option value="${b}" ${state.calBrandFilter === b ? 'selected' : ''}>${b}</option>`).join('')}
          </select>
          <select class="ds-select" data-cal-status aria-label="Status">
            <option value="">${esc(L('Mọi trạng thái', 'All statuses', '전체 상태'))}</option>
            ${statuses.map(([k, lbl]) => `<option value="${k}" ${state.calStatusFilter === k ? 'selected' : ''}>${esc(lbl)}</option>`).join('')}
          </select>
          <input class="ds-input" type="search" data-cal-search value="${esc(state.calSearch)}" placeholder="${esc(L('Lọc theo tên sự kiện…', 'Filter events…', '일정 검색…'))}" />
          <button type="button" class="ds-link ds-link--muted" data-cal-reset ${activeFilterCount ? '' : 'disabled'}>${icon('rotateCcw', 13)}${esc(t('filter.clear'))}</button>
        </div>

        ${!state.calFiltersOpen && activeFilterCount > 0 ? `<div class="ds-filter-chips">
          ${state.calBrandFilter ? `<button type="button" class="ds-filter-chip" data-rm-cal="brand">${esc(state.calBrandFilter)}${icon('x', 12)}</button>` : ''}
          ${state.calStatusFilter ? `<button type="button" class="ds-filter-chip" data-rm-cal="status">${esc(statusName[state.calStatusFilter])}${icon('x', 12)}</button>` : ''}
          ${state.calSearch ? `<button type="button" class="ds-filter-chip" data-rm-cal="search">"${esc(state.calSearch)}"${icon('x', 12)}</button>` : ''}
        </div>` : ''}

        ${calBody()}
      </div>`

    const goTo = (d) => { state.year = d.getFullYear(); state.month = d.getMonth(); state.calSelectedDay = d.getDate(); renderCalendar() }
    const step = (n) => {
      const to = month + n * covers
      if (state.calView === 'day' || state.calView === 'week') goTo(addDays(cur, state.calView === 'week' ? n * 7 : n))
      else goTo(new Date(year, to, Math.min(cur.getDate(), daysIn(year, to)))) // Jan 31 → Feb 28, not Mar 3
    }
    stageContent.querySelector('[data-cal-prev]').addEventListener('click', () => step(-1))
    stageContent.querySelector('[data-cal-next]').addEventListener('click', () => step(1))
    stageContent.querySelector('[data-cal-today]').addEventListener('click', () => goTo(TODAY))
    stageContent.querySelectorAll('[data-cal-view]').forEach((b) => b.addEventListener('click', () => { state.calView = b.dataset.calView; renderCalendar() }))
    stageContent.querySelectorAll('[data-cal-layer]').forEach((b) => b.addEventListener('click', () => { state.calLayer = b.dataset.calLayer; renderCalendar() }))
    stageContent.querySelector('[data-cal-filter-toggle]').addEventListener('click', () => { state.calFiltersOpen = !state.calFiltersOpen; renderCalendar() })
    stageContent.querySelector('[data-cal-brand]')?.addEventListener('change', (e) => { state.calBrandFilter = e.target.value; renderCalendar() })
    stageContent.querySelector('[data-cal-status]')?.addEventListener('change', (e) => { state.calStatusFilter = e.target.value; renderCalendar() })
    stageContent.querySelector('[data-cal-search]')?.addEventListener('input', (e) => { state.calSearch = e.target.value; renderCalendar() })
    stageContent.querySelector('[data-cal-reset]')?.addEventListener('click', () => { state.calBrandFilter = ''; state.calStatusFilter = ''; state.calSearch = ''; renderCalendar() })
    stageContent.querySelectorAll('[data-rm-cal]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.rmCal === 'brand') state.calBrandFilter = ''
      if (b.dataset.rmCal === 'status') state.calStatusFilter = ''
      if (b.dataset.rmCal === 'search') state.calSearch = ''
      renderCalendar()
    }))
    stageContent.querySelectorAll('[data-cal-day]').forEach((b) => b.addEventListener('click', () => {
      if (covers > 1) state.calView = 'day'
      goTo(new Date(Number(b.dataset.calDay)))
    }))
    stageContent.querySelectorAll('[data-cal-drill]').forEach((b) => b.addEventListener('click', () => {
      const m = Number(b.dataset.calDrill)
      state.calView = 'month'
      goTo(m === month ? cur : new Date(year, m, 1))
    }))
    stageContent.querySelector('[data-open-create]').addEventListener('click', openCreateDialog)
  }

  function renderRecords() {
    const filterCount = [state.recBrand, state.recStatus].filter(Boolean).length
    let rows = state.records.filter((r) => {
      if (state.recSearch && !(`${r.code} ${r.name} ${r.brand}`).toLowerCase().includes(state.recSearch.toLowerCase())) return false
      if (state.recBrand && r.brand !== state.recBrand) return false
      if (state.recStatus && r.status !== state.recStatus) return false
      return true
    })
    rows.sort((a, b) => {
      const m = state.recSort.dir === 'asc' ? 1 : -1
      return a[state.recSort.col] > b[state.recSort.col] ? m : -m
    })

    const emptyBlock = () => {
      if (state.recEmptyDemo === 'denied') {
        return `<div class="ds-empty">${icon('lock', 24)}<span class="ds-empty-title">${esc(t('empty.denied'))}</span><span class="ds-empty-desc">${esc(L('Liên hệ quản trị viên trong Control Center để được cấp quyền.', 'Contact an administrator in Control Center for access.', '접근 권한은 제어 센터 관리자에게 문의하세요.'))}</span></div>`
      }
      if (state.recEmptyDemo === 'empty') {
        return `<div class="ds-empty">${icon('inbox', 24)}<span class="ds-empty-title">${esc(t('empty.noData'))}</span><button type="button" class="ds-btn ds-btn--primary" data-open-create>${icon('plus', 15)}${esc(L('Tạo bản ghi đầu tiên', 'Create first record', '첫 항목 만들기'))}</button></div>`
      }
      return `<div class="ds-empty">${icon('searchX', 24)}<span class="ds-empty-title">${esc(t('empty.noMatch'))}</span><button type="button" class="ds-btn" data-rec-reset>${esc(t('filter.clear'))}</button></div>`
    }

    stageContent.innerHTML = `
      <div class="ds-page-head">
        <h1>${esc(pageLabel('records'))}</h1>
        <div class="ds-cluster">
          <button type="button" class="ds-btn" data-toast-info>${esc(L('Thử Toast 4s', 'Test Info Toast', '정보 토스트'))}</button>
          <button type="button" class="ds-btn ds-btn--danger" data-toast-err>${esc(L('Thử Toast Lỗi 6s', 'Test Error Toast', '오류 토스트'))}</button>
          <button type="button" class="ds-btn ds-btn--primary" data-open-create>${icon('plus', 15)}${esc(L('Thêm bản ghi', 'Add record', '항목 추가'))}</button>
        </div>
      </div>

      <div class="ds-filter-bar">
        <label class="ds-search-box">
          ${icon('search', 15)}
          <input id="recSearchInput" type="search" value="${esc(state.recSearch)}" placeholder="${esc(L('Tìm mã SKU, tên…', 'Search SKU, name…', 'SKU, 이름 검색…'))}" aria-label="${esc(t('header.search'))}" />
        </label>
        <button type="button" class="ds-filter-trigger" data-rec-ftoggle aria-expanded="${state.recFiltersOpen}" aria-controls="recFilters" data-applied="${filterCount > 0}">
          ${icon('sliders', 14)}<span>${esc(t('filter.toggle'))}${filterCount ? ' · ' + filterCount : ''}</span>
        </button>
        <div class="ds-grow"></div>
        <div class="ds-seg" role="group" aria-label="Demo empty states">
          ${[['normal', L('Có dữ liệu', 'Data', '데이터')], ['empty', L('Trống', 'Empty', '비어 있음')], ['nomatch', L('Không khớp', 'No match', '불일치')], ['denied', L('Không quyền', 'Denied', '권한 없음')]].map(([k, lbl]) => `
            <button type="button" class="ds-seg-btn" data-empty-demo="${k}" aria-pressed="${state.recEmptyDemo === k}">${esc(lbl)}</button>`).join('')}
        </div>
      </div>

      <div id="recFilters" class="ds-inline-filters" ${state.recFiltersOpen ? '' : 'hidden'}>
        <select class="ds-select" data-rec-brand aria-label="Brand">
          <option value="">${esc(L('Mọi thương hiệu', 'All brands', '전체 브랜드'))}</option>
          ${['BBIA', 'hince', 'LIPHIP'].map((b) => `<option value="${b}" ${state.recBrand === b ? 'selected' : ''}>${b}</option>`).join('')}
        </select>
        <select class="ds-select" data-rec-status aria-label="Status">
          <option value="">${esc(L('Mọi trạng thái', 'All statuses', '전체 상태'))}</option>
          <option value="active" ${state.recStatus === 'active' ? 'selected' : ''}>Active</option>
          <option value="review" ${state.recStatus === 'review' ? 'selected' : ''}>Review</option>
          <option value="paused" ${state.recStatus === 'paused' ? 'selected' : ''}>Paused</option>
        </select>
        <button type="button" class="ds-link ds-link--muted" data-rec-reset ${filterCount || state.recSearch ? '' : 'disabled'}>${icon('rotateCcw', 13)}${esc(t('filter.clear'))}</button>
      </div>

      <section class="ds-card">
        ${state.recEmptyDemo !== 'normal' || !rows.length ? emptyBlock() : `
          <div class="ds-table-scroll">
            <table class="ds-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>${esc(L('Thương hiệu', 'Brand', '브랜드'))}</th>
                  <th>${esc(L('Kênh', 'Channel', '채널'))}</th>
                  <th>${esc(L('Trạng thái', 'Status', '상태'))}</th>
                  <th class="is-num" aria-sort="${state.recSort.col === 'revenue' ? (state.recSort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}">
                    <button type="button" class="ds-sort-btn" data-sort="revenue">${esc(L('Doanh thu', 'Revenue', '매출'))}${icon('arrowUpDown', 13)}</button>
                  </th>
                  <th class="is-num" aria-sort="${state.recSort.col === 'roas' ? (state.recSort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}">
                    <button type="button" class="ds-sort-btn" data-sort="roas">ROAS${icon('arrowUpDown', 13)}</button>
                  </th>
                </tr>
              </thead>
              <tbody>
                ${rows.map((r) => `
                  <tr>
                    <td><strong>${esc(r.name)}</strong><div class="ds-meta">${esc(r.code)}</div></td>
                    <td>${esc(r.brand)}</td>
                    <td>${esc(r.channel)}</td>
                    <td><span class="ds-badge ds-badge--${r.status === 'active' ? 'positive' : r.status === 'review' ? 'warning' : 'info'}">${esc(r.status)}</span></td>
                    <td class="is-num">${esc(formatVnd(r.revenue))}</td>
                    <td class="is-num">${r.roas.toFixed(1)}×</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="ds-pager" aria-label="Pagination">
            <span>1–${rows.length} / ${rows.length}</span>
            <button type="button" class="ds-page-btn" aria-current="page">1</button>
          </div>`}
      </section>`

    $('recSearchInput').addEventListener('input', (e) => {
      state.recSearch = e.target.value
      renderRecords()
      const next = $('recSearchInput')
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length) }
    })
    stageContent.querySelector('[data-rec-ftoggle]').addEventListener('click', () => { state.recFiltersOpen = !state.recFiltersOpen; renderRecords() })
    stageContent.querySelector('[data-rec-brand]')?.addEventListener('change', (e) => { state.recBrand = e.target.value; renderRecords() })
    stageContent.querySelector('[data-rec-status]')?.addEventListener('change', (e) => { state.recStatus = e.target.value; renderRecords() })
    stageContent.querySelectorAll('[data-rec-reset]').forEach((b) => b.addEventListener('click', () => { state.recSearch = ''; state.recBrand = ''; state.recStatus = ''; state.recEmptyDemo = 'normal'; renderRecords() }))
    stageContent.querySelectorAll('[data-empty-demo]').forEach((b) => b.addEventListener('click', () => { state.recEmptyDemo = b.dataset.emptyDemo; renderRecords() }))
    stageContent.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
      const col = b.dataset.sort
      state.recSort = { col, dir: state.recSort.col === col && state.recSort.dir === 'desc' ? 'asc' : 'desc' }
      renderRecords()
    }))
    stageContent.querySelector('[data-toast-info]').addEventListener('click', () => showToast(L('Đã lưu cấu hình thành công', 'Configuration saved', '설정이 저장되었습니다'), 'info'))
    stageContent.querySelector('[data-toast-err]').addEventListener('click', () => showToast(L('Không thể đồng bộ dữ liệu máy chủ', 'Failed to sync with server', '서버 동기화에 실패했습니다'), 'error'))
    stageContent.querySelectorAll('[data-open-create]').forEach((b) => b.addEventListener('click', openCreateDialog))
  }

  function renderControlCenter() {
    const dirtyKeys = Object.keys(state.ccSaved).filter((k) => state.ccSaved[k] !== state.ccDraft[k])
    const sections = [
      { id: 'general', group: L('Cốt lõi', 'Core', '기본'), label: L('Chung & Lưu trữ', 'General & Storage', '일반 및 저장소'), count: 2 },
      { id: 'agent', group: L('Trợ lý', 'Assistant', '어시스턴트'), label: t('agent.name'), count: 2 },
      { id: 'alerts', group: L('Vận hành', 'Operations', '운영'), label: L('Thông báo & Lịch', 'Notifications & Schedule', '알림 및 일정'), count: 1 },
    ]

    stageContent.innerHTML = `
      <h1 class="ds-sr-only">${esc(t('nav.controlCenter'))}</h1>
      <div class="ds-cc-toolbar">
        <label class="ds-cc-search">
          ${icon('search', 15)}
          <input id="ccSearchInput" type="search" value="${esc(state.ccSearch)}" placeholder="${esc(L('Tìm cài đặt…', 'Search settings…', '설정 검색…'))}" aria-label="${esc(t('header.search'))}" />
        </label>
        <span class="ds-badge ds-badge--accent">${esc(BRANDS[state.brand].badge)} · LOCAL</span>
        <div class="ds-grow"></div>
        <button type="button" class="ds-btn" data-go-user>MA · Lead</button>
        <button type="button" class="ds-btn ds-btn--ghost" data-cc-revert ${dirtyKeys.length ? '' : 'disabled'}>${esc(t('action.revertAll'))}</button>
        <button type="button" class="ds-btn ds-btn--primary" data-cc-save ${dirtyKeys.length ? '' : 'disabled'}>${icon('check', 15)}<span>${esc(t('action.saveAll'))}</span></button>
      </div>

      <div class="ds-cc-layout">
        <nav class="ds-cc-nav" aria-label="Control Center sections">
          ${sections.map((s) => `
            <span class="ds-cc-nav-cap">${esc(s.group)}</span>
            <button type="button" class="ds-cc-nav-item" data-cc-sec="${s.id}" aria-current="${state.ccSection === s.id}">
              <span>${esc(s.label)}</span><span class="ds-meta">${s.count}</span>
            </button>`).join('')}
        </nav>

        <div class="ds-cc-main">
          ${state.ccSection === 'general' || state.ccSearch ? `
            <section class="ds-cc-card">
              <div class="ds-cc-card-head"><h2>${esc(L('Chung & Lưu trữ', 'General & Storage', '일반 및 저장소'))}</h2></div>
              <div class="ds-cc-row${state.ccDraft.autoSave !== state.ccSaved.autoSave ? ' is-dirty' : ''}">
                <div><strong>${esc(L('Tự động lưu cục bộ', 'Auto-save locally', '자동 로컬 저장'))}</strong><div class="ds-meta">${esc(L('Ghi thay đổi ngay vào bộ nhớ trình duyệt.', 'Persist changes immediately to local storage.', '변경 사항을 브라우저에 즉시 저장합니다.'))}</div></div>
                <div class="ds-cc-control"><button type="button" class="ds-switch" role="switch" aria-checked="${state.ccDraft.autoSave}" data-cc-toggle="autoSave" aria-label="Auto-save"><span class="ds-switch-thumb"></span></button></div>
              </div>
              <div class="ds-cc-row${state.ccDraft.strictAudit !== state.ccSaved.strictAudit ? ' is-dirty' : ''}">
                <div><strong>${esc(L('Kiểm tra tuân thủ Studio 2.0', 'Studio 2.0 conformance guard', 'Studio 2.0 규격 검사'))}</strong><div class="ds-meta">${esc(L('Cảnh báo khi có phần tử vượt ngưỡng tương phản hoặc tràn ngang.', 'Warn on contrast or overflow drift.', '대비 또는 오버플로 오류 시 경고합니다.'))}</div></div>
                <div class="ds-cc-control"><button type="button" class="ds-switch" role="switch" aria-checked="${state.ccDraft.strictAudit}" data-cc-toggle="strictAudit" aria-label="Strict audit"><span class="ds-switch-thumb"></span></button></div>
              </div>
            </section>` : ''}

          ${state.ccSection === 'agent' || state.ccSearch ? `
            <section class="ds-cc-card">
              <div class="ds-cc-card-head"><h2>${esc(t('agent.name'))}</h2></div>
              <div class="ds-cc-row${state.ccDraft.aiEnabled !== state.ccSaved.aiEnabled ? ' is-dirty' : ''}">
                <div><strong>${esc(L('Cho phép sử dụng AI Agent', 'Enable AI Agent', 'AI Agent 사용 허용'))}</strong><div class="ds-meta">${esc(L('Bật nút trợ lý trên header và trang toàn màn hình.', 'Allow launcher on header and fullscreen workspace.', '헤더 버튼 및 전체 화면 AI Agent를 활성화합니다.'))}</div></div>
                <div class="ds-cc-control"><button type="button" class="ds-switch" role="switch" aria-checked="${state.ccDraft.aiEnabled}" data-cc-toggle="aiEnabled" aria-label="AI Agent enabled"><span class="ds-switch-thumb"></span></button></div>
              </div>
              <div class="ds-cc-row${state.ccDraft.aiDefaultMode !== state.ccSaved.aiDefaultMode ? ' is-dirty' : ''}">
                <div><strong>${esc(L('Chế độ mở đầu', 'Default mode', '기본 모드'))}</strong><div class="ds-meta">${esc(L('Áp dụng cho cuộc trò chuyện mới.', 'Applied to newly started chats.', '새 대화 시작 시 적용됩니다.'))}</div></div>
                <div class="ds-cc-control">
                  <select class="ds-select" data-cc-select="aiDefaultMode" aria-label="Default AI mode">
                    <option value="ask" ${state.ccDraft.aiDefaultMode === 'ask' ? 'selected' : ''}>${esc(t('agent.mode.ask'))}</option>
                    <option value="plan" ${state.ccDraft.aiDefaultMode === 'plan' ? 'selected' : ''}>${esc(t('agent.mode.plan'))}</option>
                    <option value="review" ${state.ccDraft.aiDefaultMode === 'review' ? 'selected' : ''}>${esc(t('agent.mode.review'))}</option>
                  </select>
                </div>
              </div>
            </section>` : ''}

          ${state.ccSection === 'alerts' || state.ccSearch ? `
            <section class="ds-cc-card">
              <div class="ds-cc-card-head"><h2>${esc(L('Thông báo & Lịch', 'Notifications & Schedule', '알림 및 일정'))}</h2></div>
              <div class="ds-cc-row${state.ccDraft.digestHour !== state.ccSaved.digestHour ? ' is-dirty' : ''}">
                <div><strong>${esc(L('Giờ tổng hợp thông báo', 'Daily digest time', '일일 알림 요약 시간'))}</strong><div class="ds-meta">GMT+7</div></div>
                <div class="ds-cc-control">
                  <select class="ds-select" data-cc-select="digestHour" aria-label="Digest hour">
                    ${['08:00', '09:00', '10:00', '17:00'].map((h) => `<option value="${h}" ${state.ccDraft.digestHour === h ? 'selected' : ''}>${h}</option>`).join('')}
                  </select>
                </div>
              </div>
            </section>` : ''}
        </div>

        <aside class="ds-cc-rail">
          <div class="ds-card">
            <h3 style="margin-bottom:8px">${esc(L('Thay đổi đang chờ', 'Pending changes', '대기 중인 변경'))}</h3>
            <p style="font-size:12px">${dirtyKeys.length ? esc(L(`${dirtyKeys.length} thiết lập chưa lưu: ${dirtyKeys.join(', ')}`, `${dirtyKeys.length} unsaved changes: ${dirtyKeys.join(', ')}`, `저장되지 않은 변경 ${dirtyKeys.length}건`)) : esc(L('Mọi thiết lập đã khớp với bản lưu.', 'All settings are saved.', '모든 설정이 저장되었습니다.'))}</p>
          </div>
          <div class="ds-card">
            <h3 style="margin-bottom:8px">${esc(L('Chính sách hệ thống', 'System policy', '시스템 정책'))}</h3>
            <p style="font-size:12px">${esc(L('Thiết lập Control Center tách biệt hoàn toàn với Tùy chọn cục bộ của từng trình duyệt.', 'Control Center settings are separate from local device preferences.', '제어 센터 설정은 기기 환경설정과 분리되어 관리됩니다.'))}</p>
          </div>
        </aside>
      </div>`

    $('ccSearchInput').addEventListener('input', (e) => { state.ccSearch = e.target.value; renderControlCenter(); $('ccSearchInput')?.focus() })
    stageContent.querySelectorAll('[data-cc-sec]').forEach((b) => b.addEventListener('click', () => { state.ccSection = b.dataset.ccSec; renderControlCenter() }))
    stageContent.querySelectorAll('[data-cc-toggle]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.ccToggle
      state.ccDraft[k] = !state.ccDraft[k]
      renderAll()
    }))
    stageContent.querySelectorAll('[data-cc-select]').forEach((s) => s.addEventListener('change', (e) => {
      state.ccDraft[s.dataset.ccSelect] = e.target.value
      renderAll()
    }))
    stageContent.querySelector('[data-cc-revert]').addEventListener('click', () => {
      state.ccDraft = { ...state.ccSaved }
      renderAll()
    })
    stageContent.querySelector('[data-cc-save]').addEventListener('click', () => {
      state.ccSaved = { ...state.ccDraft }
      state.agentChatMode = state.ccSaved.aiDefaultMode
      showToast(L('Đã lưu tất cả thay đổi Control Center', 'Saved all Control Center changes', '제어 센터 설정을 모두 저장했습니다'))
      renderAll()
    })
    stageContent.querySelector('[data-go-user]').addEventListener('click', () => navigate('user'))
  }

  function renderUserSettings() {
    const perms = [
      [L('Xem dữ liệu & báo cáo', 'View data & reports', '데이터 및 보고서 조회'), true],
      [L('Tạo và chỉnh sửa công việc', 'Create & edit records', '작업 생성 및 수정'), true],
      [L('Sử dụng AI Agent', 'Use AI Agent', 'AI Agent 사용'), state.ccSaved.aiEnabled],
      [L('Quản trị Control Center', 'Manage Control Center', '제어 센터 관리'), true],
      [L('Phát hành dữ liệu thật', 'Publish production data', '운영 데이터 배포'), false],
    ]

    stageContent.innerHTML = `
      <div class="ds-user-page">
        <div class="ds-page-head">
          <h1>${esc(t('nav.userSettings'))}</h1>
          <span class="ds-badge ds-badge--accent">${esc(BRANDS[state.brand].name)} · LOCAL</span>
        </div>

        <div class="ds-user-cols">
          <div class="ds-user-stack">
            <section class="ds-user-card">
              <h2>${esc(t('settings.profile'))}</h2>
              <div class="ds-user-identity">
                <span class="ds-avatar">MA</span>
                <div>
                  <strong style="font-size:15px">Minh Anh</strong>
                  <div class="ds-meta">minh.anh@example.com</div>
                </div>
              </div>
              <div class="ds-user-line"><span>${esc(L('Mã nhân sự', 'Employee ID', '사번'))}</span><strong>SO-001</strong></div>
              <div class="ds-user-line"><span>${esc(L('Phòng ban', 'Department', '부서'))}</span><strong>SynergyOne Architecture</strong></div>
              <div class="ds-user-line"><span>${esc(L('Vai trò', 'Role', '역할'))}</span><strong>Product Lead</strong></div>
            </section>

            <section class="ds-user-card">
              <h2>${esc(t('settings.devicePrefs'))}</h2>
              <div class="ds-user-line">
                <label for="prefTheme">${esc(t('settings.theme'))}</label>
                <select id="prefTheme" class="ds-select">
                  <option value="light" ${state.theme === 'light' ? 'selected' : ''}>${esc(t('settings.themeLight'))}</option>
                  <option value="dark" ${state.theme === 'dark' ? 'selected' : ''}>${esc(t('settings.themeDark'))}</option>
                </select>
              </div>
              <div class="ds-user-line">
                <label for="prefLang">${esc(t('settings.language'))}</label>
                <select id="prefLang" class="ds-select">
                  <option value="vi" ${state.lang === 'vi' ? 'selected' : ''}>Tiếng Việt</option>
                  <option value="en" ${state.lang === 'en' ? 'selected' : ''}>English</option>
                  <option value="ko" ${state.lang === 'ko' ? 'selected' : ''}>한국어</option>
                </select>
              </div>
              <div class="ds-user-line">
                <label for="prefBrand">${esc(L('Thử bảng màu Brand', 'Preview Brand Preset', '브랜드 프리셋'))}</label>
                <select id="prefBrand" class="ds-select">
                  ${Object.entries(BRANDS).map(([k, b]) => `<option value="${k}" ${state.brand === k ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}
                </select>
              </div>
            </section>
          </div>

          <section class="ds-user-card">
            <div class="ds-card-head" style="margin-bottom:0">
              <h2>${esc(t('settings.permissions', { app: BRANDS[state.brand].name }))}</h2>
              <span class="ds-badge ds-badge--positive">HROS · Verified</span>
            </div>
            ${perms.map(([label, ok]) => `
              <div class="ds-user-line">
                <span>${esc(label)}</span>
                <span class="${ok ? 'ds-perm-granted' : 'ds-perm-denied'}">${ok ? '✓ ' + esc(t('settings.allowed')) : '— ' + esc(t('settings.notGranted'))}</span>
              </div>`).join('')}
          </section>
        </div>
      </div>`

    $('prefTheme').addEventListener('change', (e) => { setTheme(e.target.value) })
    $('prefLang').addEventListener('change', (e) => { setLang(e.target.value) })
    $('prefBrand').addEventListener('change', (e) => { setBrand(e.target.value) })
  }

  // ==================== AI AGENT PANEL ====================
  function renderAgent() {
    const open = state.agentMode !== 'closed'
    const full = state.agentMode === 'full'
    appEl.classList.toggle('has-agent-side', state.agentMode === 'side')
    mrPanel.hidden = !open
    mrPanel.className = `ds-agent-panel ${full ? 'is-full' : 'is-side'}${full && !state.agentContextOpen ? ' hide-context' : ''}${full && state.agentContextOpen ? ' show-context-overlay' : ''}`
    if (!open) return

    const scopeName = state.agentScope === 'page' ? pageLabel(state.route) : state.appDisplay
    const powerOn = state.agentPowerByScope[state.agentScope] && state.ccSaved.aiEnabled
    const thread = state.agentThreads.find((th) => th.id === state.agentActiveThread) || state.agentThreads[0]

    const quickPrompts = [
      { cmd: '/summary', title: L('Tóm tắt tình hình kỳ hiện tại', 'Summarize current period', '현재 기간 요약'), sub: L('Doanh thu, ROAS và các điểm nghẽn', 'Revenue, ROAS & bottlenecks', '매출, ROAS 및 병목') },
      { cmd: '/overdue', title: L('Liệt kê việc quá hạn cần ưu tiên', 'List overdue priority items', '지연된 우선 작업 보기'), sub: L('Sắp xếp theo mức khẩn cấp', 'Sorted by urgency', '긴급도 순 정렬') },
      { cmd: '/plan', title: L('Đề xuất lịch hành động tuần tới', 'Draft next week action plan', '다음 주 실행 계획 초안'), sub: L('Dựa trên sự kiện đang mở', 'Based on active schedule', '진행 일정 기반') },
      { cmd: '/audit', title: L('Kiểm tra tuân thủ giao diện Studio 2.0', 'Check Studio 2.0 UI compliance', 'Studio 2.0 UI 규격 점검'), sub: L('Token, tương phản và responsive', 'Tokens, contrast & responsive', '토큰, 대비 및 반응형') },
    ]

    mrPanel.innerHTML = `
      <div class="ds-agent-bar">
        <img class="ds-agent-bar-mascot" src="../assets/mascot/mr-one.png" alt="" />
        <select class="ds-select ds-agent-scope" data-ag-scope aria-label="${esc(L('Phạm vi', 'Scope', '범위'))}" ${state.agentBusy ? 'disabled' : ''}>
          <option value="page" ${state.agentScope === 'page' ? 'selected' : ''}>${esc(L('Trang này', 'This page', '현재 페이지'))}</option>
          <option value="workspace" ${state.agentScope === 'workspace' ? 'selected' : ''}>${esc(L('Toàn ứng dụng', 'Entire app', '앱 전체'))}</option>
        </select>
        <button type="button" class="ds-agent-power" data-ag-power aria-pressed="${powerOn}" ${state.agentBusy || !state.ccSaved.aiEnabled ? 'disabled' : ''}>${powerOn ? 'ON' : 'OFF'}</button>
        <div class="ds-grow"></div>
        <button type="button" class="ds-agent-icon" data-ag-new title="${esc(t('agent.newChat'))}" aria-label="${esc(t('agent.newChat'))}" ${state.agentBusy ? 'disabled' : ''}>${icon('squarePen', 16)}</button>
        ${!full ? `<button type="button" class="ds-agent-icon" data-ag-history aria-pressed="${state.agentHistoryOpen}" title="${esc(t('agent.history'))}" aria-label="${esc(t('agent.history'))}" ${state.agentBusy ? 'disabled' : ''}>${icon('history', 16)}</button>`
               : `<button type="button" class="ds-agent-icon" data-ag-export title="${esc(t('agent.export'))}" aria-label="${esc(t('agent.export'))}">${icon('download', 16)}</button>`}
        <button type="button" class="ds-agent-icon" data-ag-context aria-pressed="${state.agentContextOpen}" title="${esc(t('agent.context'))}" aria-label="${esc(t('agent.context'))}">${icon('panelRight', 16)}</button>
        <button type="button" class="ds-agent-icon ds-agent-expand" data-ag-expand title="${esc(full ? t('agent.collapse') : t('agent.expand'))}" aria-label="${esc(full ? t('agent.collapse') : t('agent.expand'))}">${icon(full ? 'minimize2' : 'maximize2', 16)}</button>
        <button type="button" class="ds-agent-icon" data-ag-close title="${esc(t('agent.close'))}" aria-label="${esc(t('agent.close'))}">${icon('x', 16)}</button>
      </div>

      <div class="ds-agent-trail">
        <span>${esc(scopeName)}</span>
        <span>${esc(L('Studio 2.0 · Quy tắc cục bộ', 'Studio 2.0 · Local rules', 'Studio 2.0 · 로컬 규칙'))}</span>
      </div>

      <div class="ds-agent-shell">
        <aside class="ds-agent-threads" aria-label="${esc(t('agent.history'))}">
          <input class="ds-input" type="search" placeholder="${esc(t('agent.searchChats'))}" aria-label="${esc(t('agent.searchChats'))}" />
          ${state.agentThreads.map((th) => `
            <button type="button" class="ds-agent-thread-btn" data-ag-thread="${th.id}" aria-current="${th.id === thread.id}">
              <span class="ds-ellipsis">${esc(tx(th.title))}</span>
              <small class="ds-meta">${th.messages.length} msg</small>
            </button>`).join('')}
        </aside>

        <div class="ds-agent-main">
          <div class="ds-agent-stream">
            <div class="ds-agent-frame">
              ${!thread.messages.length ? `
                <div class="ds-agent-zero">
                  <div class="ds-agent-zero-brand"><img src="../assets/mascot/mr-one.png" alt="" /><span>${esc(t('agent.name'))}</span></div>
                  <h2>${esc(L('Bạn cần hỗ trợ gì?', 'How can I help with this scope?', '무엇을 도와드릴까요?'))}</h2>
                  <div class="ds-agent-prompts">
                    ${quickPrompts.map((p) => `<button type="button" class="ds-agent-prompt-card" data-ag-prompt="${esc(p.title)}"><strong>${esc(p.title)}</strong><small>${esc(p.sub)}</small></button>`).join('')}
                  </div>
                </div>` : thread.messages.map((m, idx) => m.role === 'user'
                  ? `<div class="ds-msg-user">${esc(m.text)}</div>`
                  : `<div class="ds-msg-assistant">
                      <div>${esc(m.text)}</div>
                      <div class="ds-msg-refs">↳ ${esc(m.mode)} · ${esc(L('trả lời mẫu', 'sample reply', '샘플 답변'))}</div>
                      <div class="ds-msg-actions">
                        <button type="button" class="ds-btn ds-btn--ghost" style="min-height:28px;padding:0 10px" data-ag-copy="${idx}">${icon('copy', 13)}${esc(t('agent.copy'))}</button>
                      </div>
                    </div>`).join('')}
              ${state.agentBusy ? `<div class="ds-msg-assistant"><em>${esc(t('agent.analyzing'))}</em></div>` : ''}
            </div>
          </div>

          ${!powerOn ? `<div class="ds-agent-gate">
            <span style="display:inline-flex;align-items:center;gap:6px">${icon('shieldCheck', 16)}<strong>${esc(t('agent.manualMode'))}</strong></span>
            <button type="button" class="ds-btn ds-btn--soft" id="agEnableBtn" ${!state.ccSaved.aiEnabled ? 'disabled' : ''}>${esc(t('agent.turnOnFor', { scope: scopeName }))}</button>
          </div>` : ''}

          <div class="ds-agent-compose-wrap">
            <div class="ds-agent-compose">
              <div class="ds-agent-chips"><span class="ds-agent-chip">${esc(scopeName)}</span></div>
              <textarea id="agTextarea" class="ds-agent-textarea" rows="${full ? 3 : 2}" placeholder="${esc(t('agent.placeholder'))}" aria-label="${esc(t('agent.composerLabel'))}">${esc(state.agentDraft)}</textarea>
              <div class="ds-agent-tools">
                <button type="button" class="ds-agent-icon" data-ag-attach title="${esc(t('agent.attach'))}" aria-label="${esc(t('agent.attach'))}">${icon('paperclip', 15)}</button>
                <button type="button" class="ds-agent-icon" data-ag-cmd title="${esc(t('agent.commands'))}" aria-label="${esc(t('agent.commands'))}">${icon('command', 15)}</button>
                <select class="ds-select ds-agent-mode" data-ag-mode aria-label="${esc(L('Chế độ', 'Mode', '모드'))}">
                  <option value="ask" ${state.agentChatMode === 'ask' ? 'selected' : ''}>${esc(t('agent.mode.ask'))}</option>
                  <option value="plan" ${state.agentChatMode === 'plan' ? 'selected' : ''}>${esc(t('agent.mode.plan'))}</option>
                  <option value="review" ${state.agentChatMode === 'review' ? 'selected' : ''}>${esc(t('agent.mode.review'))}</option>
                </select>
                <button type="button" class="ds-agent-send" data-ag-send title="${esc(state.agentBusy ? t('agent.stop') : t('agent.send'))}" aria-label="${esc(state.agentBusy ? t('agent.stop') : t('agent.send'))}" ${!state.agentBusy && (!powerOn || !state.agentDraft.trim()) ? 'disabled' : ''}>
                  ${icon(state.agentBusy ? 'square' : 'arrowUp', state.agentBusy ? 13 : 16)}
                </button>
              </div>
            </div>
          </div>
        </div>

        <aside class="ds-agent-context" aria-label="${esc(t('agent.context'))}">
          <h3>${esc(t('agent.context'))}</h3>
          <div class="st-row"><span>${esc(L('Phạm vi', 'Scope', '범위'))}</span><strong>${esc(scopeName)}</strong></div>
          <div class="st-row"><span>${esc(L('Chế độ', 'Mode', '모드'))}</span><strong>${esc(t('agent.mode.' + state.agentChatMode))}</strong></div>
          <div class="st-row"><span>${esc(L('Việc đang mở', 'Open items', '작업'))}</span><strong>${state.queueItems.filter((x) => !x.done).length}</strong></div>
        </aside>

        ${!full && state.agentHistoryOpen ? `<div class="ds-agent-popover" role="dialog" aria-label="${esc(t('agent.history'))}">
          <strong>${esc(t('agent.history'))}</strong>
          <input class="ds-input" type="search" placeholder="${esc(t('agent.searchChats'))}" />
          ${state.agentThreads.map((th) => `<button type="button" class="ds-agent-thread-btn" data-ag-thread="${th.id}" aria-current="${th.id === thread.id}">${esc(tx(th.title))}</button>`).join('')}
        </div>` : ''}

        ${!full && state.agentContextOpen ? `<div class="ds-agent-popover" role="dialog" aria-label="${esc(t('agent.context'))}">
          <strong>${esc(t('agent.context'))}</strong>
          <p style="font-size:12px">${esc(scopeName)} · ${esc(BRANDS[state.brand].name)}</p>
        </div>` : ''}
      </div>`

    // Wire AI Agent events
    mrPanel.querySelector('[data-ag-scope]').addEventListener('change', (e) => { state.agentScope = e.target.value; renderAgent() })
    mrPanel.querySelector('[data-ag-power]').addEventListener('click', () => {
      state.agentPowerByScope[state.agentScope] = !state.agentPowerByScope[state.agentScope]
      renderAgent()
    })
    mrPanel.querySelector('#agEnableBtn')?.addEventListener('click', () => {
      state.agentPowerByScope[state.agentScope] = true
      renderAgent()
      $('agTextarea')?.focus()
    })
    mrPanel.querySelector('[data-ag-new]').addEventListener('click', () => {
      const id = 't' + Date.now()
      state.agentThreads.unshift({ id, title: L('Hội thoại mới', 'New chat', '새 대화'), messages: [] })
      state.agentActiveThread = id
      renderAgent()
    })
    mrPanel.querySelector('[data-ag-history]')?.addEventListener('click', () => { state.agentHistoryOpen = !state.agentHistoryOpen; state.agentContextOpen = false; renderAgent() })
    mrPanel.querySelector('[data-ag-context]').addEventListener('click', () => { state.agentContextOpen = !state.agentContextOpen; state.agentHistoryOpen = false; renderAgent() })
    mrPanel.querySelector('[data-ag-export]')?.addEventListener('click', () => {
      if (!thread.messages.length) return showToast(L('Hội thoại chưa có tin nhắn', 'This chat has no messages yet', '아직 메시지가 없습니다'))
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([thread.messages.map((m) => `**${m.role === 'user' ? 'Minh Anh' : 'AI Agent'}**\n\n${m.text}`).join('\n\n')], { type: 'text/markdown' }))
      a.download = 'ai-agent-chat.md'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 1000)
      showToast(L('Đã xuất hội thoại (.md)', 'Exported chat (.md)', '대화를 내보냈습니다 (.md)'))
    })
    mrPanel.querySelector('[data-ag-expand]').addEventListener('click', () => {
      state.agentMode = full ? 'side' : 'full'
      state.agentHistoryOpen = false
      if (state.agentMode === 'full') state.agentContextOpen = window.innerWidth > 1020
      else state.agentContextOpen = false
      renderAll()
    })
    mrPanel.querySelector('[data-ag-close]').addEventListener('click', () => {
      state.agentMode = 'closed'
      renderAll()
      agentBtn.focus()
    })
    mrPanel.querySelectorAll('[data-ag-thread]').forEach((b) => b.addEventListener('click', () => {
      state.agentActiveThread = b.dataset.agThread
      state.agentHistoryOpen = false
      renderAgent()
    }))
    mrPanel.querySelectorAll('[data-ag-prompt]').forEach((b) => b.addEventListener('click', () => {
      state.agentDraft = b.dataset.agPrompt
      renderAgent()
      $('agTextarea')?.focus()
    }))
    mrPanel.querySelector('[data-ag-mode]').addEventListener('change', (e) => { state.agentChatMode = e.target.value; renderAgent() })
    const ta = $('agTextarea')
    ta.addEventListener('input', (e) => {
      state.agentDraft = e.target.value
      const sendBtn = mrPanel.querySelector('[data-ag-send]')
      if (sendBtn && !state.agentBusy) sendBtn.disabled = !powerOn || !state.agentDraft.trim()
    })
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) {
        e.preventDefault()
        if (powerOn && state.agentDraft.trim() && !state.agentBusy) sendAgentMessage()
      }
    })
    mrPanel.querySelector('[data-ag-send]').addEventListener('click', () => {
      if (state.agentBusy) {
        clearTimeout(state.agentTimer)
        state.agentBusy = false
        const last = thread.messages.pop()
        if (last && last.role === 'user') state.agentDraft = last.text
        syncMascot()
        renderAgent()
        $('agTextarea')?.focus()
      } else if (powerOn && state.agentDraft.trim()) {
        sendAgentMessage()
      }
    })
    mrPanel.querySelectorAll('[data-ag-copy]').forEach((b) => b.addEventListener('click', () => {
      // writeText is missing on plain http, so start inside a promise and catch that too
      Promise.resolve().then(() => navigator.clipboard.writeText(thread.messages[b.dataset.agCopy].text))
        .then(() => showToast(t('agent.copied')), () => showToast(L('Trình duyệt chặn sao chép', 'The browser blocked copying', '브라우저가 복사를 막았습니다'), 'error'))
    }))
  }

  function sendAgentMessage() {
    const thread = state.agentThreads.find((th) => th.id === state.agentActiveThread)
    if (!thread) return
    const prompt = state.agentDraft.trim()
    thread.messages.push({ role: 'user', text: prompt })
    if (thread.messages.length === 1) thread.title = prompt.slice(0, 36)
    state.agentDraft = ''
    state.agentBusy = true
    syncMascot()
    renderAgent()

    const delay = reducedMotion() ? 50 : 600
    state.agentTimer = setTimeout(() => {
      state.agentBusy = false
      const open = state.queueItems.filter((x) => !x.done).length
      thread.messages.push({
        role: 'assistant',
        mode: t('agent.mode.' + state.agentChatMode),
        text: L(
          `Đây là câu trả lời mẫu cho "${prompt}". ${pageLabel(state.route)} đang có ${open} việc cần xử lý. App mẫu chưa nối với AI thật.`,
          `This is a sample reply to "${prompt}". ${pageLabel(state.route)} has ${open} open action items. The starter is not connected to a real AI.`,
          `"${prompt}"에 대한 샘플 답변입니다. ${pageLabel(state.route)}에 미완료 작업이 ${open}건 있습니다. 스타터 앱은 실제 AI와 연결되어 있지 않습니다.`
        ),
      })
      syncMascot()
      renderAgent()
    }, delay)
  }

  function focusAgentTarget() {
    const powerOn = state.agentPowerByScope[state.agentScope] && state.ccSaved.aiEnabled
    const el = powerOn ? $('agTextarea') : $('agEnableBtn')
    if (el) el.focus()
  }

  // ==================== DIALOGS ====================
  function openSearchDialog() {
    openDialog($('searchDialog'), (dlg) => {
      const routes = ['dashboard', 'queue', 'calendar', 'records', 'control', 'user']
      const renderList = (q = '') => {
        const matches = routes.filter((r) => pageLabel(r).toLowerCase().includes(q.toLowerCase()))
        const listEl = dlg.querySelector('.st-search-list')
        listEl.innerHTML = matches.length
          ? matches.map((r) => `<button type="button" class="st-search-item" data-jump="${r}"><span>${esc(pageLabel(r))}</span><span class="ds-meta">#${r}</span></button>`).join('')
          : `<div class="ds-empty" style="min-height:90px">${icon('searchX', 20)}<span class="ds-empty-desc">${esc(t('empty.noMatch'))}</span></div>`
        listEl.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => { dlg.close(); navigate(b.dataset.jump) }))
      }
      dlg.innerHTML = `<div class="ds-dialog-inner">
        <div class="ds-dialog-head">
          <h2 id="searchDialogTitle">${esc(t('header.search'))}</h2>
          <button type="button" class="ds-icon-btn" data-close aria-label="${esc(t('action.close'))}">${icon('x', 16)}</button>
        </div>
        <div class="ds-dialog-body">
          <input type="search" class="ds-input" data-focus placeholder="${esc(L('Gõ tên trang rồi nhấn Enter…', 'Type page name and press Enter…', '페이지 이름을 입력하고 Enter…'))}" />
          <div class="st-search-list"></div>
        </div>
      </div>`
      dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close())
      const input = dlg.querySelector('input')
      input.addEventListener('input', () => renderList(input.value))
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const first = dlg.querySelector('[data-jump]')
          if (first) { e.preventDefault(); first.click() }
        }
      })
      renderList('')
    })
  }

  function openGuideDialog() {
    openDialog($('guideDialog'), (dlg) => {
      dlg.innerHTML = `<div class="ds-dialog-inner">
        <div class="ds-dialog-head">
          <h2 id="guideDialogTitle">${esc(t('nav.manual'))} · SynergyOne Studio 2.0</h2>
          <button type="button" class="ds-icon-btn" data-close aria-label="${esc(t('action.close'))}">${icon('x', 16)}</button>
        </div>
        <div class="ds-dialog-body">
          <div class="ds-notice ds-notice--info">${icon('bookOpen', 16)}<span>${esc(L('Starter App chuẩn 100% SynergyOne Studio 2.0. Dùng làm mẫu đối chiếu khi khởi tạo ứng dụng mới.', '100% Studio 2.0 compliant Starter App. Use as reference when scaffolding new SynergyOne apps.', '100% Studio 2.0 규격 스타터 앱입니다. 새 앱 초기화 기준으로 사용하세요.'))}</span></div>
          <div class="st-row"><strong>⌘K / Ctrl+K</strong><span>${esc(t('header.search'))}</span></div>
          <div class="st-row"><strong>Escape</strong><span>${esc(L('Gỡ từng lớp phủ từ trên xuống dưới, trả focus đúng nút mở', 'Peels one overlay layer per press and restores focus', '오버레이를 한 단계씩 닫고 포커스를 복원'))}</span></div>
          <div class="st-row"><strong>VI / EN / KO</strong><span>${esc(L('Bấm 1 chạm trên header để xoay vòng 3 ngôn ngữ', 'One-click language cycle on header', '헤더에서 원클릭으로 3개 언어 순환'))}</span></div>
        </div>
      </div>`
      dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close())
    })
  }

  function openCreateDialog() {
    const sources = [['Vận hành', 'Operations', '운영'], ['Sản xuất', 'Production', '제작'], ['Quảng cáo', 'Ads', '광고'], ['CSKH', 'Customer care', '고객 지원']]
    openDialog($('createDialog'), (dlg) => {
      dlg.innerHTML = `<form class="ds-dialog-inner" method="dialog">
        <div class="ds-dialog-head">
          <h2 id="createDialogTitle">${esc(L('Thêm công việc mới', 'Create new item', '새 작업 추가'))}</h2>
          <button type="button" class="ds-icon-btn" data-close aria-label="${esc(t('action.close'))}">${icon('x', 16)}</button>
        </div>
        <div class="ds-dialog-body">
          <div class="ds-field">
            <label class="ds-label" for="newTitle">${esc(L('Tiêu đề', 'Title', '제목'))}</label>
            <input id="newTitle" class="ds-input" data-focus required placeholder="${esc(L('Nhập tên công việc…', 'Enter task title…', '작업 제목 입력…'))}" />
          </div>
          <div class="st-form-grid">
            <div class="ds-field">
              <label class="ds-label" for="newSource">${esc(L('Nguồn', 'Source', '출처'))}</label>
              <select id="newSource" class="ds-select">
                ${sources.map((s, i) => `<option value="${i}">${esc(L(...s))}</option>`).join('')}
              </select>
            </div>
            <div class="ds-field">
              <label class="ds-label" for="newGroup">${esc(L('Nhóm ưu tiên', 'Priority group', '우선 그룹'))}</label>
              <select id="newGroup" class="ds-select">
                <option value="today">${esc(L('Đến hạn hôm nay', 'Due today', '오늘 마감'))}</option>
                <option value="approval">${esc(L('Chờ duyệt', 'Pending approval', '승인 대기'))}</option>
                <option value="overdue">${esc(L('Quá hạn', 'Overdue', '기한 초과'))}</option>
              </select>
            </div>
          </div>
        </div>
        <div class="ds-dialog-foot">
          <button type="button" class="ds-btn" data-close>${esc(t('action.cancel'))}</button>
          <button type="submit" class="ds-btn ds-btn--primary">${esc(t('action.save'))}</button>
        </div>
      </form>`
      dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dlg.close()))
      dlg.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault()
        const title = dlg.querySelector('#newTitle').value.trim()
        if (!title) return
        const group = dlg.querySelector('#newGroup').value
        state.queueItems.unshift({
          id: 'Q-' + (106 + state.queueItems.length),
          title,
          source: sources[dlg.querySelector('#newSource').value],
          owner: 'Minh Anh',
          group,
          due: ['22/12', 'Dec 22', '12.22'],
          late: group === 'overdue',
          tone: group === 'overdue' ? 'danger' : group === 'today' ? 'warning' : 'info',
          done: false,
        })
        dlg.close()
        showToast(L('Đã thêm vào Việc cần xử lý', 'Added to Action items', '처리할 작업에 추가되었습니다'))
        renderAll()
      })
    })
  }

  // ==================== NAVIGATION & ACTIONS ====================
  function navigate(route) {
    state.route = route
    if (window.location.hash !== '#' + route) {
      history.replaceState(null, '', '#' + route)
    }
    renderAll()
  }

  function setLang(next) {
    state.lang = next
    try { localStorage.setItem('starter.lang', next) } catch {}
    renderAll()
  }

  function setTheme(next) {
    state.theme = next
    try { localStorage.setItem('starter.theme', next) } catch {}
    renderAll()
  }

  function setBrand(next) {
    if (!BRANDS[next]) return
    state.brand = next
    try { localStorage.setItem('starter.brand', next) } catch {}
    renderAll()
  }

  function renderPage() {
    if (state.route === 'dashboard') renderDashboard()
    else if (state.route === 'queue') renderQueue()
    else if (state.route === 'calendar') renderCalendar()
    else if (state.route === 'records') renderRecords()
    else if (state.route === 'control') renderControlCenter()
    else if (state.route === 'user') renderUserSettings()
    else renderDashboard()
  }

  function renderAll() {
    appEl.classList.toggle('is-collapsed', state.collapsed)
    appEl.classList.toggle('is-drawer-open', state.drawerOpen)
    syncRootAttrs()
    renderHeader()
    renderNotifications()
    renderSidebar()
    renderPage()
    renderAgent()
    renderFooter()
  }

  // Global Event Wiring
  menuBtn.addEventListener('click', () => {
    state.drawerOpen = !state.drawerOpen
    renderAll()
    if (state.drawerOpen) $('sidebarNav').querySelector('.ds-nav-item')?.focus()
  })
  $('drawerScrim').addEventListener('click', () => { state.drawerOpen = false; renderAll(); menuBtn.focus() })
  foldBtn.addEventListener('click', () => { state.collapsed = !state.collapsed; renderAll() })
  $('wordmarkBtn').addEventListener('click', () => { if (state.agentMode === 'full') state.agentMode = 'side'; navigate('dashboard') })
  finderBtn.addEventListener('click', openSearchDialog)
  bellBtn.addEventListener('click', () => {
    state.notifOpen = !state.notifOpen
    renderHeader()
    renderNotifications()
    if (state.notifOpen) notifPanel.focus()
  })
  langBtn.addEventListener('click', () => setLang(DS.i18n.cycle[state.lang] || 'vi'))
  themeBtn.addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'))
  agentBtn.addEventListener('click', () => {
    if (state.agentMode === 'closed') {
      state.agentMode = 'side'
      renderAll()
      focusAgentTarget()
    } else if (state.agentMode === 'side') {
      state.agentMode = 'closed'
      renderAll()
      agentBtn.focus()
    } else {
      state.agentMode = 'side'
      state.agentContextOpen = false
      renderAll()
    }
  })
  $('userBtn').addEventListener('click', () => {
    if (state.agentMode === 'full') state.agentMode = 'side'
    state.drawerOpen = false
    navigate('user')
  })
  $('footSampleBtn').addEventListener('click', () => navigate('user'))

  // Outside click closes notifications
  document.addEventListener('pointerdown', (e) => {
    if (state.notifOpen && !e.target.closest('.ds-notif-wrap')) {
      state.notifOpen = false
      renderHeader()
      renderNotifications()
    }
  })

  // Global Keyboard Shortcuts (⌘K / Ctrl+K + Canonical Escape Stack)
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      if (!document.querySelector('dialog[open]')) {
        e.preventDefault()
        openSearchDialog()
      }
      return
    }
    if (e.key !== 'Escape' || e.isComposing || e.keyCode === 229) return
    if (document.querySelector('dialog[open]')) return

    const active = document.activeElement
    if (active && active.tagName === 'INPUT' && active.type === 'search' && active.value.length > 0) {
      active.value = ''
      active.dispatchEvent(new Event('input', { bubbles: true }))
      e.preventDefault()
      return
    }
    if (state.drawerOpen) {
      e.preventDefault()
      state.drawerOpen = false
      renderAll()
      menuBtn.focus()
      return
    }
    if (state.notifOpen) {
      e.preventDefault()
      state.notifOpen = false
      renderHeader()
      renderNotifications()
      bellBtn.focus()
      return
    }
    if (state.agentHistoryOpen) {
      e.preventDefault()
      state.agentHistoryOpen = false
      renderAgent()
      $('agTextarea')?.focus()
      return
    }
    if (state.agentContextOpen && (state.agentMode === 'side' || mrPanel.clientWidth <= 1020)) {
      e.preventDefault()
      state.agentContextOpen = false
      renderAgent()
      return
    }
    if (state.agentMode === 'full') {
      e.preventDefault()
      state.agentMode = 'side'
      state.agentContextOpen = false
      renderAll()
      return
    }
    if (state.agentMode === 'side') {
      e.preventDefault()
      state.agentMode = 'closed'
      renderAll()
      agentBtn.focus()
    }
  }, { capture: true })

  // Support hash route on load
  const initialHash = window.location.hash.replace(/^#/, '')
  if (['dashboard', 'queue', 'calendar', 'records', 'control', 'user'].includes(initialHash)) {
    state.route = initialHash
  }

  // Expose tiny inspection helper for automated QA (read-only / brand switch)
  window.__STARTER_API__ = { setBrand, setTheme, setLang, navigate, getState: () => ({ ...state }) }

  renderAll()
})()
