// Local DOM diagnostics. No network requests or persistent storage.
function auditLayout({ peers = [], fill = [], aligned = [], tolerance = 1 } = {}) {
  const issues = []
  const visible = selector => [...document.querySelectorAll(selector)].filter(el =>
    el.getClientRects().length && getComputedStyle(el).visibility === 'visible')
  const root = document.documentElement
  if (root.scrollWidth > root.clientWidth + tolerance)
    issues.push({issue:'overflow', excess:root.scrollWidth-root.clientWidth})
  for (const selector of peers) {
    const heights = visible(selector).map(el => el.getBoundingClientRect().height)
    if (heights.length < 2) issues.push({issue:'insufficient-peers',selector})
    else if (Math.max(...heights)-Math.min(...heights)>tolerance)
      issues.push({issue:'height',selector,heights})
  }
  // Controls inside a scroll area and fixed actions can each fill their
  // parent while disagreeing about the actual edges on screen.
  for (const pair of aligned) {
    if (!Array.isArray(pair) || pair.length !== 2)
      throw new TypeError('Each aligned pair needs two selectors.')
    const matches = pair.map(visible)
    if (matches.some(nodes => nodes.length !== 1)) {
      issues.push({issue:'alignment-target', selectors:pair, counts:matches.map(nodes => nodes.length)})
      continue
    }
    const [a, b] = matches.map(([el]) => el.getBoundingClientRect())
    const gaps = [a.left - b.left, a.right - b.right]
    if (gaps.some(gap => Math.abs(gap) > tolerance))
      issues.push({issue:'misaligned', selectors:pair, gaps})
  }
  for (const selector of fill) {
    const nodes = visible(selector)
    if (!nodes.length) issues.push({issue:'missing',selector})
    nodes.forEach((el,index) => {
      const parent = el.parentElement
      const style = getComputedStyle(parent)
      const left = parent.getBoundingClientRect().left + parent.clientLeft
      const rect = el.getBoundingClientRect()
      const gaps = [rect.left-left-parseFloat(style.paddingLeft),
        left+parent.clientWidth-parseFloat(style.paddingRight)-rect.right]
      if (gaps.some(gap => Math.abs(gap)>tolerance))
        issues.push({issue:'edges',selector,index,gaps})
    })
  }
  if (matchMedia('(pointer:coarse), (max-width: 768px)').matches) {
    visible('input,textarea,select,[contenteditable="true"]').forEach((el,index) => {
      if (el.matches('input') && /^(checkbox|radio|range|button|submit|reset|file|color|image)$/.test(el.type)) return
      const size = parseFloat(getComputedStyle(el).fontSize)
      if (size<16) issues.push({issue:'small-editable',index,size})
    })
  }
  return issues
}

// Hover, press and focus effects that a clipping ancestor cuts off.
// Call hoverTargets() to list elements whose :hover, :active or :focus-visible
// rules move, scale or outline them. Hover or focus each one for real, wait for
// its transition, then call auditClip(element). Horizontal scrollers clip both
// axes, so a lift inside a row of chips is cut at the top.
function hoverTargets() {
  const moving = /transform|translate|scale|rotate|box-shadow|outline|filter/
  const selectors = new Set()
  const walk = rules => {
    for (const rule of rules) {
      if (rule.cssRules) walk(rule.cssRules)
      if (!rule.selectorText || !/:(hover|active|focus-visible)/.test(rule.selectorText)) continue
      if (!moving.test(rule.style.cssText)) continue
      rule.selectorText.split(',').forEach(part => {
        const base = part.replace(/:(hover|active|focus-visible|focus-within)/g, '').trim()
        if (base) selectors.add(base)
      })
    }
  }
  for (const sheet of document.styleSheets) {
    try { walk(sheet.cssRules) } catch { /* cross-origin sheet */ }
  }
  const nodes = new Set()
  for (const selector of selectors) {
    try {
      // Media that zooms inside its own frame is a deliberate crop, not a clipped effect
      document.querySelectorAll(selector).forEach(el => { if (el.getClientRects().length && !el.matches('img, picture, video, svg, canvas')) nodes.add(el) })
    } catch { /* selector the DOM cannot match */ }
  }
  return [...nodes]
}

function auditClip(el, { tolerance = 0.5 } = {}) {
  const style = getComputedStyle(el)
  const rect = el.getBoundingClientRect()
  const ring = style.outlineStyle === 'none' ? 0 :
    Math.max(0, parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset))
  const box = { top: rect.top - ring, right: rect.right + ring, bottom: rect.bottom + ring, left: rect.left - ring }
  const issues = []
  if (style.visibility !== 'visible' || el.closest('[hidden], [inert], [aria-hidden="true"]')) return issues
  for (let node = el.parentElement; node && node !== document.documentElement; node = node.parentElement) {
    const s = getComputedStyle(node)
    const clips = s.overflowX !== 'visible' || s.overflowY !== 'visible' || /paint|strict|content/.test(s.contain) || s.clipPath !== 'none'
    if (!clips) continue
    const r = node.getBoundingClientRect()
    const inner = { top: r.top + node.clientTop, left: r.left + node.clientLeft }
    inner.bottom = inner.top + node.clientHeight
    inner.right = inner.left + node.clientWidth
    // Mostly outside its clipping ancestor means hidden on purpose, such as a
    // closed menu, not an effect that spills over.
    const shown = Math.max(0, Math.min(rect.right, inner.right) - Math.max(rect.left, inner.left)) *
      Math.max(0, Math.min(rect.bottom, inner.bottom) - Math.max(rect.top, inner.top))
    if (shown < rect.width * rect.height * 0.75) return issues
    if (getComputedStyle(node).opacity === '0') return issues
    const cut = {
      top: inner.top - box.top, bottom: box.bottom - inner.bottom,
      left: inner.left - box.left, right: box.right - inner.right,
    }
    // A horizontal scroller is expected to hide items past its ends; only the
    // cross axis counts there.
    if (s.overflowX !== 'visible' && node.scrollWidth > node.clientWidth + 1) { cut.left = 0; cut.right = 0 }
    if (s.overflowY !== 'visible' && node.scrollHeight > node.clientHeight + 1) { cut.top = 0; cut.bottom = 0 }
    const edges = Object.entries(cut).filter(([, v]) => v > tolerance).map(([k, v]) => [k, Math.round(v * 10) / 10])
    if (edges.length) issues.push({ issue: 'clipped', ancestor: node.tagName.toLowerCase() + (node.className && typeof node.className === 'string' ? '.' + node.className.trim().split(/\s+/)[0] : ''), edges: Object.fromEntries(edges) })
  }
  return issues
}

// Rows of controls inside a drawn container, such as a pill navigation bar or a toolbar: are both outer insets
// optically equal? The eye compares the ink of a text link with the edge of a filled button, not their boxes.
// Visible edge of an item: its own box when it draws a background or border, else the ink of its text or image.
function auditBalance({ tolerance = 6 } = {}) {
  const drawn = (el) => { const s = getComputedStyle(el); return (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') || s.backgroundImage !== 'none' || parseFloat(s.borderLeftWidth) > 0 || s.boxShadow !== 'none'; };
  const ink = (el) => {
    // A filled shape reads larger than its box: count half its side padding as optical inset.
    if (drawn(el)) { const r = el.getBoundingClientRect(), s = getComputedStyle(el); const pl = parseFloat(s.paddingLeft) / 2, pr = parseFloat(s.paddingRight) / 2; return { left: r.left + pl, right: r.right - pr, top: r.top, bottom: r.bottom }; }
    const rects = [];
    const walk = (n) => { for (const c of n.childNodes) {
      if (c.nodeType === 3 && c.textContent.trim()) { const r = document.createRange(); r.selectNodeContents(c); rects.push(...[...r.getClientRects()].filter((x) => x.width > 0)); }
      else if (c.nodeType === 1 && getComputedStyle(c).display !== 'none') { if (/^(IMG|SVG|PICTURE|VIDEO|CANVAS)$/i.test(c.tagName) || drawn(c)) rects.push(c.getBoundingClientRect()); else walk(c); }
    } };
    walk(el);
    if (!rects.length) return el.getBoundingClientRect();
    return { left: Math.min(...rects.map((r) => r.left)), right: Math.max(...rects.map((r) => r.right)), top: Math.min(...rects.map((r) => r.top)), bottom: Math.max(...rects.map((r) => r.bottom)) };
  };
  const out = [];
  const containers = [...document.querySelectorAll('header, header *, nav, nav *, [role="toolbar"], footer *, main *')].filter((el) => {
    const r = el.getBoundingClientRect(); if (r.width < 160 || r.height > 160 || !drawn(el)) return false;
    const s = getComputedStyle(el); return parseFloat(s.borderTopLeftRadius) >= 8 || parseFloat(s.borderLeftWidth) > 0;
  });
  for (const box of containers) {
    const b = box.getBoundingClientRect();
    const items = [...box.querySelectorAll('a[href], button')].filter((a) => a.getClientRects().length && getComputedStyle(a).visibility !== 'hidden' && !a.parentElement.closest('a, button'))
      .map((a) => ({ a, r: ink(a) })).filter(({ r }) => r.right - r.left > 0 && r.right > b.left && r.left < b.right && r.bottom > b.top && r.top < b.bottom);
    if (items.length < 2) continue;
    const mid = (b.top + b.bottom) / 2;
    const row = items.filter(({ r }) => r.top < mid && r.bottom > mid);
    if (row.length < 2) continue;
    row.sort((x, y) => x.r.left - y.r.left);
    const left = row[0].r.left - b.left, right = b.right - row[row.length - 1].r.right;
    // Large asymmetry is a layout choice (a left-aligned row); a near miss is the defect.
    if (left < 0 || right < 0) continue // items scrolled or animating past the edge, not an inset
    if (Math.abs(left - right) > tolerance && Math.abs(left - right) > 0.2 * Math.max(left, right) && Math.max(left, right) < 4 * Math.max(1, Math.min(left, right))) {
      const name = (el) => (el.getAttribute('aria-label') || el.textContent).trim().replace(/\s+/g, ' ').slice(0, 24);
      // Exact correction: move the smaller inset up to the larger one by half the difference each way.
      const half = Math.round((left - right) / 2)
      const s = getComputedStyle(box)
      const fix = `on ${box.tagName.toLowerCase()}.${String(box.getAttribute('class') || '').split(' ')[0]}: padding-left ${parseFloat(s.paddingLeft)}px -> ${Math.max(0, parseFloat(s.paddingLeft) - half)}px, padding-right ${parseFloat(s.paddingRight)}px -> ${Math.max(0, parseFloat(s.paddingRight) + half)}px. If the space comes from an inner track (grid 1fr auto 1fr, justify-content), move ${Math.abs(half)}px of it from the ${half > 0 ? 'outer left' : 'outer right'} edge to the inner side of that track instead`
      out.push({ issue: 'unbalanced', container: box.tagName.toLowerCase() + '.' + String(box.getAttribute('class') || '').split(' ')[0], left: Math.round(left), right: Math.round(right), first: name(row[0].a), last: name(row[row.length - 1].a), fix })
    }
  }
  return out;
}
