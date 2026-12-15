import { test, after, before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'

let browser
before(async () => {
  const executablePath = process.env.CHROME_PATH
  browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' })
})
after(async () => browser?.close())

const snippets = file => [...readFileSync('references/' + file + '.md', 'utf8')
  .matchAll(/```(?:css|js|html)\r?\n([\s\S]*?)```/g)].map(match => match[1])
const [trigger, reveal] = snippets('transitions')
const [, box, stabilize] = snippets('stability')

async function openDialog(t, width = 1280, height = 800) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'no-preference' })
  t.after(() => page.close())
  await page.setContent(`<!doctype html>
    <style>
      ${reveal}
      ${box}
      dialog { padding:0; border:0; width:min(440px,100%); max-width:none; max-height:90dvh }
      dialog[open] { display:flex; flex-direction:column }
      @media(max-width:600px) { dialog { height:100dvh; max-height:none } }
      main { min-height:0; overflow:auto; flex:auto; scrollbar-gutter:stable }
      header,footer { flex:none; height:48px }
      .detail { line-height:22px }
      .next { height:90px }
      #extra { transition: grid-template-rows 240ms ease-in-out, opacity 240ms }
      #extra[data-open=false] { opacity:0 }
      @media(prefers-reduced-motion:reduce) { #extra { transition:none } }
    </style>
    <dialog><header>Delivery options</header><main>${trigger}
      <div class="next">Delivery estimate</div></main><footer>Confirm</footer></dialog>`)
  await page.addScriptTag({ path: resolve('scripts/audit-transition.js') })
  await page.evaluate(() => {
    const trigger = document.querySelector('button')
    const extra = document.querySelector('#extra')
    document.querySelector('dialog').showModal()
    trigger.onclick = () => {
      const open = extra.dataset.open !== 'true'
      extra.dataset.open = String(open)
      trigger.setAttribute('aria-expanded', String(open))
      extra.inert = !open
    }
  })
  // Let font loading and the first top-layer paint finish before measuring a toggle.
  await page.evaluate(async () => {
    await document.fonts.ready
    for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame)
  })
  return page
}

function toggle(page) {
  return page.evaluate(async () => {
    const report = await auditTransition({
      act: () => document.querySelector('button').click(),
      duration: 440,
      watch: [
        { selector: '#extra' },
        { selector: 'dialog' },
        { selector: '.next', metric: 'top' },
        { selector: 'main', metric: 'clientWidth', expect: 'fixed' }
      ]
    })
    return report.results
  })
}

test('A fade cannot conceal a one-frame height jump in a fixed sheet', async t => {
  const page = await openDialog(t, 390)
  await page.addStyleTag({ content: '#extra { transition:opacity 240ms }' })
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  for (const state of ['true','false']) {
    const tracks = await toggle(page)
    assert.equal(await page.locator('#extra').getAttribute('data-open'), state)
    assert.deepEqual(tracks.map(track => track.status), ['jump','unchanged','jump','fixed'])
  }
})

for (const [width, height] of [[1280,800],[390,844],[1140,200]]) {
  test('Conditional disclosure in both directions at ' + width + '×' + height, async t => {
    const page = await openDialog(t, width, height)
    const forward = await toggle(page)
    const reverse = await toggle(page)
    for (const result of [forward, reverse]) {
      assert.equal(result[0].status, 'interpolated', JSON.stringify(result))
      assert.equal(result[1].status, width < 600 || height < 300 ? 'unchanged' : 'interpolated')
      assert.equal(result[2].status, 'interpolated')
      assert.equal(result[3].status, 'fixed')
    }
    assert.equal(forward[0].to, reverse[0].from)
    assert.equal(reverse[0].to, 0)
    assert.equal(await page.locator('#extra').evaluate(el => el.inert), true)
    assert.ok(await page.locator('footer').evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
  })
}

test('Reduced motion settles immediately without a false jump finding', async t => {
  const page = await openDialog(t)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const results = await toggle(page)
  assert.equal(results[0].status, 'reduced')
  assert.equal(results[0].intermediate, 0)
  assert.ok(results[0].to > 0)
})

test('Replacing and restoring content on the same tab moves the next field continuously', async t => {
  const page = await openDialog(t)
  await page.locator('main').evaluate(el => {
    el.innerHTML = '<div class="variable"><div class="content"><p style="height:84px;margin:0">Attachment</p></div></div><textarea></textarea>'
  })
  await page.addScriptTag({ content: stabilize + '\nstabilize(document.querySelector(".variable"))' })
  for (const target of [164,84]) {
    const results = await page.evaluate(async target => {
      const report = await auditTransition({
        act: () => {
          const message = document.createElement('p')
          message.style.cssText = 'height:' + target + 'px;margin:0'
          message.textContent = target === 84 ? 'Attachment' : 'Choose a file'
          document.querySelector('.content').replaceChildren(message)
        },
        watch: [{ selector: '.variable' }, { selector: 'textarea', metric: 'top' }],
        duration: 450
      })
      return report.results
    }, target)
    assert.equal(results[0].to, target)
    assert.deepEqual(results.map(track => track.status), ['interpolated','interpolated'])
  }
})

test('A disappearing selector or a moving anchor cannot pass as a fixed region', async t => {
  const page = await openDialog(t)
  const statuses = await page.evaluate(async () => (await auditTransition({
    act: () => document.querySelector('.next').remove(),
    watch: [{ selector: '.next' }, { selector: 'footer', metric: 'top', expect: 'fixed' }],
    duration: 250
  })).results.map(track => track.status))
  assert.deepEqual(statuses, ['missing','drift'])
})
