// Auditoría orientativa del DOM actual. Sin red, persistencia ni lectura de valores.
function auditPage({ publicPage = true } = {}) {
  const issues = []
  const all = selector => [...document.querySelectorAll(selector)]
  const visible = selector => all(selector).filter(el =>
    el.getClientRects().length && getComputedStyle(el).visibility === 'visible')
  const check = (condition, issue, index) => {
    if (!condition) issues.push(index === undefined ? { issue } : { issue, index })
  }
  const isWebUrl = value => {
    try { return ['http:', 'https:'].includes(new URL(value).protocol) }
    catch { return false }
  }
  const named = el => el.getAttribute('aria-label')?.trim() ||
    el.getAttribute('aria-labelledby')?.split(/\s+/).some(id =>
      document.getElementById(id)?.textContent.trim())
  check(document.documentElement.lang.trim(), 'language')
  check(document.title.trim() && all('title').filter(el => el.parentElement === document.head).length === 1, 'title')
  check(visible('main, [role="main"]').length === 1, 'main')
  check(visible('h1').length === 1, 'review-h1')
  let previous = 0
  visible('h1,h2,h3,h4,h5,h6').forEach((el, i) => {
    const level = Number(el.localName[1])
    check(level <= previous + 1, 'heading-gap', i)
    check(el.textContent.trim() || named(el), 'empty-heading', i)
    previous = level
  })
  const ids = new Set()
  all('[id]').forEach((el, i) => {
    check(el.id && !ids.has(el.id), 'duplicate-or-empty-id', i)
    ids.add(el.id)
  })
  visible('img').forEach((el, i) => check(el.hasAttribute('alt'), 'missing-alt', i))
  visible('input,textarea,select').forEach((el, i) => {
    if (el.matches('input[type=button],input[type=reset],input[type=submit],input[type=image]')) return
    check([...el.labels || []].some(l => l.textContent.trim()) || named(el), 'field-name', i)
  })
  visible('a[href],button').forEach((el, i) => {
    check(el.innerText.trim() || named(el) || el.querySelector('img[alt]:not([alt=""])'), 'control-name', i)
    check(!el.querySelector('a[href],button,input,select,textarea'), 'nested-control', i)
  })
  if (!publicPage) return issues
  const canonical = all('link[rel~="canonical"]')
  check(canonical.length === 1 && isWebUrl(canonical[0].getAttribute('href')), 'canonical')
  const descriptions = all('meta[name="description" i]')
  check(descriptions.length === 1 && descriptions[0].content.trim(), 'description')
  check(!all('meta[name="robots" i]').some(el => /\b(noindex|none)\b/i.test(el.content)), 'review-noindex')
  all('link[rel~="alternate"][hreflang]').forEach((el, i) =>
    check(el.hreflang.trim() && isWebUrl(el.getAttribute('href')), 'alternate', i))
  all('script[type="application/ld+json"]').forEach((el, i) => {
    try {
      const data = JSON.parse(el.textContent)
      check(data && typeof data === 'object' && Object.keys(data).length, 'review-jsonld', i)
    } catch { check(false, 'invalid-jsonld', i) }
  })
  return issues
}
