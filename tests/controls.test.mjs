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
  test('Controles, foco y carga a ' + width + ' px', async t => {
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
    const submit = page.getByRole('button', { name: 'Guardar cambios' })
    const before = await submit.boundingBox()
    await submit.evaluate(el => el.setAttribute('aria-busy', 'true'))
    assert.deepEqual(await submit.boundingBox(), before)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await submit.evaluate(el => getComputedStyle(el, '::after').animationName), 'none')
  })
}

test('Etiquetas largas y texto ampliado dentro de un panel', async t => {
  const page = await fixture(t, 1440)
  await page.evaluate(() => {
    document.querySelector('label').firstChild.textContent = 'Título completo que se mostrará en la pantalla de reproducción'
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

test('Semántica de la vista privada y política de indexación', async t => {
  const page = await fixture(t)
  assert.deepEqual(await page.evaluate(() => auditPage({ publicPage: false })), [])
  assert.deepEqual(await page.evaluate(() => auditPage().map(i => i.issue)),
    ['canonical', 'description', 'review-noindex'])
})

test('Ruta pública, metadatos y defectos de marcado', async t => {
  const page = await fixture(t)
  await page.setContent('<!doctype html><html lang="es"><head><title>Obra</title><link rel="canonical" href="https://example.org/obra"><meta name="description" content="Ficha de obra"></head><body><main><h1>Obra</h1></main></body></html>')
  await page.addScriptTag({ path: resolve('scripts/audit-page.js') })
  assert.deepEqual(await page.evaluate(() => auditPage()), [])
  const found = await page.evaluate(() => {
    document.querySelector('main').innerHTML += '<h3 id="a">Ficha</h3><input id="a"><button></button>'
    const data = document.createElement('script')
    data.type = 'application/ld+json'
    data.textContent = '{'
    document.head.append(data)
    return auditPage().map(i => i.issue)
  })
  assert.deepEqual(found, ['heading-gap','duplicate-or-empty-id','field-name','control-name','invalid-jsonld'])
})

test('Detecta desbordamiento, desnivel, hueco y fuente pequeña', async t => {
  const page = await fixture(t)
  await page.addStyleTag({ content: 'body{width:120vw}.track input{width:60%;height:90px;font-size:12px}' })
  const found = await page.evaluate(() => auditLayout({ peers: ['input,select'], fill: ['input'] }).map(i => i.issue))
  assert.deepEqual(found, ['overflow','height','edges','small-editable'])
})

test('Todos los enlaces locales de las guías existen', () => {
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

test('El pie sigue al contenido sin variar el ancho útil', async t => {
  const page = await fixture(t)
  const recipe = readFileSync('references/estabilidad.md', 'utf8')
  const [base, box, script] = [...recipe.matchAll(/```(?:css|js)\r?\n([\s\S]*?)```/g)].map(m => m[1])
  page.setDefaultTimeout(2500)
  await page.setContent('<!doctype html><style>' + base + box + 'header,footer{height:50px}</style>' +
    '<header></header><main><div class="variable"><div class="contenido"></div></div></main><footer></footer>')
  await page.addScriptTag({ content: script + '\nconst limpiar = estabilizar(document.querySelector(".variable"))' })
  const snapshot = () => page.evaluate(() => [
    document.querySelector('footer').offsetTop, document.documentElement.clientWidth
  ])
  const [initial, width] = await snapshot()
  assert.equal(initial, 750)
  const resize = height => page.locator('.contenido').evaluate((el, h) => { el.style.height = h + 'px' }, height)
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
    const content = document.querySelector('.contenido')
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
  await page.evaluate(() => limpiar())
})
