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

test('Filtering through empty and restored states moves the footer continuously', async t => {
  const page = await browser.newPage({ viewport: { width: 390, height: 680 }, reducedMotion: 'no-preference' })
  t.after(() => page.close())
  await page.setContent(`<!doctype html><style>${box}
    html { scrollbar-gutter:stable }
    body { margin:0 }
    .row { height:96px }
    footer { height:48px }
    </style>
    <button>Filter</button>
    <main class="variable"><div class="content"></div></main>
    <footer>Contact</footer>`)
  await page.addScriptTag({ path: resolve('scripts/audit-transition.js') })
  await page.addScriptTag({ content: stabilize })
  await page.evaluate(() => {
    const list = document.querySelector('.content')
    const draw = count => {
      list.replaceChildren()
      if (!count) list.textContent = 'No results'
      for (let i = 0; i < count; i++) {
        const row = document.createElement('div')
        row.className = 'row'
        row.textContent = 'Item ' + i
        list.append(row)
      }
    }
    draw(8)
    stabilize(document.querySelector('main'))
    const counts = [1, 0, 8]
    document.querySelector('button').onclick = () => draw(counts.shift())
  })
  for (const count of [1, 0, 8]) {
    const checks = await page.evaluate(async () => (await auditTransition({
      act: () => document.querySelector('button').click(),
      watch: [
        { selector: 'main' }, { selector: 'footer', metric: 'top' },
        { selector: 'html', metric: 'clientWidth', expect: 'fixed' }
      ],
      duration: 500
    })).results)
    assert.equal(await page.locator('.row').count(), count)
    assert.deepEqual(checks.map(track => track.status), ['interpolated', 'interpolated', 'fixed'])
    assert.equal(await page.locator('main').evaluate(el => el.clientHeight), await page.locator('.content').evaluate(el => el.clientHeight))
  }
})

async function gallery(t) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  t.after(() => page.close())
  const src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100"/></svg>')
  await page.setContent(`<style>
    img { position:fixed; object-fit:contain; transform-origin:top left }
    #thumb { left:10px; top:500px; width:140px; height:100px }
    #photo { left:80px; top:100px; width:200px; height:200px }
  </style><img id="thumb" src="${src}"><dialog><img id="photo" src="${src}"></dialog>`)
  await page.addScriptTag({ path: resolve('scripts/audit-transition.js') })
  await page.evaluate(async () => {
    await Promise.all([...document.images].map(img => img.decode()))
    const detail = document.querySelector('dialog')
    detail.showModal()
    window.check = async mode => {
      const photo = document.querySelector('#photo')
      const thumb = document.querySelector('#thumb')
      const action = () => {
        if (mode === 'instant') return detail.close()
        const transform = mode === 'fade' ? 'none' :
          'translate(-50px,' + (mode === 'stale' ? 365 : 400) + 'px) scale(.5)'
        const animation = photo.animate([{ transform: 'none' }, {
          transform, opacity: mode === 'fade' ? 0 : 1
        }], { duration: 260, easing: 'ease-in-out', fill: 'both' })
        animation.onfinish = () => requestAnimationFrame(() => {
          detail.close()
          if (mode === 'shift') setTimeout(() => { thumb.style.left = '25px' }, 45)
        })
      }
      return auditReturn({ act: action, duration: 520 })
    }
  })
  return page
}

for (const [mode, expected] of [
  ['match', 'landed'], ['stale', 'missed-target'], ['fade', 'missed-target'],
  ['shift', 'handoff-shift'], ['instant', 'missed-target']
]) {
  test('Photo return detects ' + mode + ' on a narrow screen', async t => {
    const page = await gallery(t)
    const result = await page.evaluate(mode => check(mode), mode)
    assert.equal(result.status, expected)
    if (mode === 'match') assert.ok(result.gap <= 2)
    if (mode === 'stale') assert.ok(result.gap >= 34)
  })
}

test('Return probe honors reduced motion and refuses ambiguous thumbnails', async t => {
  const page = await gallery(t)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(async () => {
    const copy = document.querySelector('#thumb').cloneNode()
    copy.id = 'duplicate'
    document.body.append(copy)
    await copy.decode()
  })
  await assert.rejects(page.evaluate(() => check('instant')), /actual opener/)
  await page.locator('#duplicate').evaluate(el => el.remove())
  assert.equal(await page.evaluate(async () => (await check('instant')).status), 'reduced')
})

async function motionPage(t) {
  const page = await browser.newPage({ reducedMotion: 'no-preference' })
  t.after(() => page.close())
  await page.setContent('<main><button>Open</button><button>Close</button></main><aside></aside>')
  await page.addScriptTag({ path: resolve('scripts/audit-transition.js') })
  return page
}

test('Motion inventory isolates active owners and leaves playback intact', async t => {
  const page = await motionPage(t)
  const report = await page.evaluate(async () => {
    const [a, b] = document.querySelectorAll('button')
    const play = node => node.animate({ transform: ['none', 'translateX(10px)'] }, 5000)
    const effects = [play(a), play(a), play(b), play(document.querySelector('aside'))]
    await Promise.all(effects.map(animation => animation.ready))
    const result = auditMotion('main')
    return { result, target: result.targets[result.issues[0].target] === a,
      running: effects.every(animation => animation.playState === 'running') }
  })
  assert.equal(report.result.count, 3)
  assert.deepEqual(report.result.issues.map(i => [i.issue, i.property]), [['shared-property', 'transform']])
  assert.ok(report.target && report.running)
  assert.ok(!('targets' in report.result))
  await assert.rejects(page.evaluate(() => auditMotion('button')), /unique motion region/)
})

test('Motion inventory distinguishes delayed content, endless travel and paused effects', async t => {
  const page = await motionPage(t)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const results = await page.evaluate(async () => {
    const [a, b] = document.querySelectorAll('button')
    a.focus()
    const reveal = a.animate({ opacity: [0, 1] }, { delay: 5000, duration: 200, fill: 'backwards' })
    const loop = b.animate({ translate: ['0 0', '8px 0'] }, { iterations: Infinity, duration: 600 })
    const paused = b.animate({ translate: ['0 0', '2px 0'] }, 5000)
    paused.pause()
    await Promise.all([reveal.ready, loop.ready, paused.ready])
    const during = auditMotion()
    reveal.cancel()
    loop.cancel()
    return [during, auditMotion()]
  })
  assert.equal(results[0].issues.find(i => i.issue === 'delayed-hidden').containsFocus, true)
  assert.deepEqual(results[0].issues.map(i => i.issue).sort(),
    ['continuous', 'delayed-hidden', 'review-reduced-motion'])
  assert.deepEqual(results[1], { reduced: true, count: 0, issues: [] })
})
