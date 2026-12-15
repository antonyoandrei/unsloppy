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
