import { test, after, before } from 'node:test'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { chromium } from 'playwright-core'

let browser
before(async () => {
  const executablePath = process.env.CHROME_PATH
  browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' })
})
after(async () => browser?.close())

const page = (lift) => `<!doctype html><style>
  body { margin: 40px; font: 16px sans-serif }
  .row { display: flex; gap: 8px; overflow-x: auto; }
  .chip { padding: 8px 14px; border: 0; border-radius: 99px; background: gold; transition: none }
  .chip:hover { ${lift ? 'translate: 0 -3px; box-shadow: 0 4px 10px #0004;' : 'background: orange;'} }
  .chip:focus-visible { outline: 2px solid navy; outline-offset: ${lift ? '3px' : '-3px'} }
</style><div class="row"><button class="chip">Todas</button><button class="chip">España</button></div>`

async function load(t, lift) {
  const p = await browser.newPage({ viewport: { width: 1000, height: 400 } })
  t.after(() => p.close())
  await p.setContent(page(lift))
  await p.addScriptTag({ path: resolve('scripts/audit-layout.js') })
  return p
}

test('A lifted chip inside a horizontal row is reported as clipped', async t => {
  const p = await load(t, true)
  assert.ok(await p.evaluate(() => hoverTargets().some(el => el.textContent === 'Todas')))
  await p.hover('text=Todas')
  const hover = await p.evaluate(() => auditClip(document.querySelector('.chip')))
  assert.equal(hover[0]?.issue, 'clipped')
  assert.ok(hover[0].edges.top > 0)
  await p.mouse.move(0, 0)
  await p.keyboard.press('Tab')
  const focus = await p.evaluate(() => auditClip(document.activeElement))
  assert.equal(focus[0]?.issue, 'clipped')
})

test('A chip that changes colour and an inset focus ring pass', async t => {
  const p = await load(t, false)
  await p.hover('text=Todas')
  assert.deepEqual(await p.evaluate(() => auditClip(document.querySelector('.chip'))), [])
  await p.mouse.move(0, 0)
  await p.keyboard.press('Tab')
  assert.deepEqual(await p.evaluate(() => auditClip(document.activeElement)), [])
})

test('A pill bar is balanced by optical edges, not boxes', async t => {
  const p = await load(t, false)
  const bar = right => p.evaluate(right => {
    document.body.insertAdjacentHTML('beforeend', `<nav class="bar" style="display:flex;align-items:center;gap:24px;width:max-content;padding:8px ${right}px 8px 28px;border-radius:32px;background:#333">
      <a href="#a" style="color:#fff">Show</a><a href="#b" style="color:#fff">Team</a>
      <a href="#c" style="background:gold;padding:10px 14px;border-radius:99px">Tickets</a></nav>`)
    const r = auditBalance()
    document.querySelector('.bar').remove()
    return r
  }, right)
  assert.deepEqual(await bar(21), [])
  const off = await bar(8)
  assert.equal(off[0]?.issue, 'unbalanced')
  assert.ok(off[0].left > off[0].right)
})
