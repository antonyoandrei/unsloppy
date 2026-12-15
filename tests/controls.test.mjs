import { test, after, before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

let browser
before(async () => {
  const executablePath = process.env.CHROME_PATH
  browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' })
})
after(async () => browser?.close())

async function fixture(t, width = 390) {
  const page = await browser.newPage({ reducedMotion: 'no-preference', viewport: { width, height: 800 } })
  t.after(() => page.close())
  await page.goto(pathToFileURL(resolve('assets/controls.html')).href)
  for (const script of ['audit-layout', 'audit-page']) {
    await page.addScriptTag({ path: resolve('scripts', script + '.js') })
  }
  return page
}

for (const width of [320, 390, 493, 512, 520, 768, 1440]) {
  test('Controls, focus, and loading at ' + width + ' px', async t => {
    const page = await fixture(t, width)
    await page.keyboard.press('Tab')
    assert.equal(await page.locator('input:focus-visible').count(), 1)
    const result = await page.evaluate(() => {
      const row = document.querySelector('.actions')
      const first = row.firstElementChild.getBoundingClientRect()
      const last = row.lastElementChild.getBoundingClientRect()
      const bounds = row.getBoundingClientRect()
      return {
        gap: Math.max(Math.abs(first.left - bounds.left), Math.abs(last.right - bounds.right)),
        issues: auditLayout({ peers: ['.actions button', '.fields :is(input, select)'],
          fill: ['input', 'select', ...(innerWidth < 480 ? ['button'] : [])] })
      }
    })
    assert.deepEqual(result.issues, [])
    assert.ok(result.gap <= 1)
    const submit = page.getByRole('button', { name: 'Save changes' })
    const before = await submit.boundingBox()
    await submit.evaluate(el => el.setAttribute('aria-busy', 'true'))
    assert.deepEqual(await submit.boundingBox(), before)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await submit.evaluate(el => getComputedStyle(el, '::after').animationName), 'none')
  })
}

test('Long labels and enlarged text inside a panel', async t => {
  const page = await fixture(t, 1440)
  await page.evaluate(() => {
    document.querySelector('label').firstChild.textContent = 'Full track title as it will appear on the playback screen'
    document.querySelector('main').style.maxWidth = '640px'
  })
  const tops = await page.locator('input,select').evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().top))
  assert.equal(tops[0], tops[1])
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%'
    document.querySelector('main').style.maxWidth = '320px'
  })
  assert.equal(await page.evaluate(() => document.querySelector('main').scrollWidth <= 320), true)
})

test('Private view semantics and indexing policy', async t => {
  const page = await fixture(t)
  assert.deepEqual(await page.evaluate(() => auditPage({ publicPage: false })), [])
  assert.deepEqual(await page.evaluate(() => auditPage().map(i => i.issue)),
    ['canonical', 'description', 'review-noindex'])
})

test('Public route, metadata, and markup issues', async t => {
  const page = await fixture(t)
  await page.setContent('<!doctype html><html lang="en"><head><title>Work</title><link rel="canonical" href="https://example.org/work"><meta name="description" content="Project details"></head><body><main><h1>Work</h1></main></body></html>')
  await page.addScriptTag({ path: resolve('scripts/audit-page.js') })
  assert.deepEqual(await page.evaluate(() => auditPage()), [])
  const found = await page.evaluate(() => {
    document.querySelector('main').innerHTML += '<h3 id="a">Details</h3><input id="a"><button></button>'
    const data = document.createElement('script')
    data.type = 'application/ld+json'
    data.textContent = '{'
    document.head.append(data)
    return auditPage().map(i => i.issue)
  })
  assert.deepEqual(found, ['heading-gap','duplicate-or-empty-id','field-name','control-name','invalid-jsonld'])
})

test('Detects overflow, unequal heights, gaps, and small text', async t => {
  const page = await fixture(t)
  await page.addStyleTag({ content: 'body{width:120vw}.track input{width:60%;height:90px;font-size:12px}' })
  const found = await page.evaluate(() => auditLayout({ peers: ['input,select'], fill: ['input'] }).map(i => i.issue))
  assert.deepEqual(found, ['overflow','height','edges','small-editable'])
})

test('All local guide links resolve', () => {
  function verify(file, visited = new Set()) {
    if (visited.has(file)) return
    visited.add(file)
    const text = readFileSync(file, 'utf8')
    for (const [, target] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:/.test(target)) continue
      const path = resolve(file, '..', target)
      assert.ok(existsSync(path), target)
      if (path.endsWith('.md')) verify(path, visited)
    }
  }
  verify(resolve('README.md'))
})

test('Footer follows content without changing usable width', async t => {
  const page = await fixture(t)
  const recipe = readFileSync('references/stability.md', 'utf8')
  const [base, box, script] = [...recipe.matchAll(/```(?:css|js)\r?\n([\s\S]*?)```/g)].map(m => m[1])
  page.setDefaultTimeout(2500)
  await page.setContent('<!doctype html><style>' + base + box + 'header,footer{height:50px}</style>' +
    '<header></header><main><div class="variable"><div class="content"></div></div></main><footer></footer>')
  await page.addScriptTag({ content: script + '\nconst cleanup = stabilize(document.querySelector(".variable"))' })
  const snapshot = () => page.evaluate(() => [
    document.querySelector('footer').offsetTop, document.documentElement.clientWidth
  ])
  const [initial, width] = await snapshot()
  assert.equal(initial, 750)
  const resize = height => page.locator('.content').evaluate((el, h) => { el.style.height = h + 'px' }, height)
  // Wait for ResizeObserver delivery before sampling the animated geometry.
  const settle = () => page.evaluate(async () => {
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))
    await Promise.all(document.getAnimations().map(animation => animation.finished))
  })
  await resize(100)
  await settle()
  assert.deepEqual(await snapshot(), [initial, width])
  await resize(1100)
  await settle()
  assert.deepEqual(await snapshot(), [1150, width])
  const interrupted = await page.evaluate(async () => {
    const content = document.querySelector('.content')
    content.style.height = '0px'
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))
    const animation = document.querySelector('.variable').getAnimations()[0]
    if (!animation) return false
    animation.currentTime = 120
    content.style.height = '350px'
    return true
  })
  assert.ok(interrupted)
  await settle()
  assert.equal(await page.locator('.variable').evaluate(el => el.offsetHeight), 350)
  assert.deepEqual(await snapshot(), [initial, width])
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await resize(1200)
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
  assert.deepEqual(await snapshot(), [1250, width])
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  await page.evaluate(() => cleanup())
})

test('A visible icon still needs a name after its caption disappears on mobile', async t => {
  const page = await fixture(t, 1280)
  await page.setContent(`<!doctype html><html lang="en"><title>Shop</title>
    <style>@media(max-width:600px){button span{display:none}}</style>
    <main><h1>Shop</h1><button><svg aria-hidden="true" width="22" height="22"></svg>
    <span>Choose store</span></button></main></html>`)
  await page.addScriptTag({ path: resolve('scripts/audit-page.js') })
  const issues = () => page.evaluate(() => auditPage({ publicPage: false }).map(x => x.issue))
  assert.deepEqual(await issues(), [])
  await page.setViewportSize({ width: 390, height: 844 })
  assert.deepEqual(await issues(), ['control-name'])
  await page.locator('button').evaluate(btn => btn.setAttribute('aria-label', 'Choose store'))
  assert.deepEqual(await issues(), [])
  assert.equal(await page.getByRole('button', { name: 'Choose store' }).count(), 1)
})

test('A scrollable body can fill its parent and still miss the fixed action edge', async t => {
  const page = await fixture(t)
  await page.setContent(`<!doctype html><style>
    section { padding: 0 18px }
    .body { padding-right: 33px }
  </style><section class="body"><div id="item">Item</div></section>
  <section><div id="buttons">Actions</div></section>`)
  await page.addScriptTag({ path: resolve('scripts/audit-layout.js') })
  const check = () => page.evaluate(() => auditLayout({
    fill: ['#item', '#buttons'], aligned: [['#item', '#buttons']]
  }))
  const issues = await check()
  assert.equal(issues.length, 1)
  assert.equal(issues[0].issue, 'misaligned')
  assert.deepEqual(issues[0].gaps, [0, -15])
  await page.locator('.body').evaluate(el => el.style.paddingRight = '18px')
  assert.deepEqual(await check(), [])
  await page.locator('#buttons').evaluate(el => el.hidden = true)
  assert.equal((await check()).find(x => x.issue === 'alignment-target').counts[1], 0)
})
