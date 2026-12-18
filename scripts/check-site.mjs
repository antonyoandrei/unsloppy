#!/usr/bin/env node
// One-command pass over a running site: layout, page checks, clipped hover and focus,
// focus visibility, height drift while scrolling, console errors and a slow navigation.
// Usage: node check-site.mjs <base-url> [route ...] [--out dir] [--widths 1440x900,390x844]
// Needs playwright-core (set PLAYWRIGHT_CORE to its index.mjs if it is not resolvable) and Chrome.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); if (i < 0) return fallback; const [v] = args.splice(i, 2).slice(1); return v; };
const out = opt('--out', 'unsloppy-check');
const widths = opt('--widths', '1440x900,390x844').split(',').map((s) => s.split('x').map(Number));
const [base, ...given] = args;
if (!base) { console.error('Usage: node check-site.mjs <base-url> [route ...] [--out dir]'); process.exit(2); }
const origin = new URL(base).origin;

const { chromium } = await import(process.env.PLAYWRIGHT_CORE ? pathToFileURL(process.env.PLAYWRIGHT_CORE).href : 'playwright-core');
const probes = (await Promise.all(['audit-layout.js', 'audit-page.js'].map((f) => readFile(join(here, f), 'utf8')))).join('\n')
  + '\nObject.assign(window, { auditLayout, hoverTargets, auditClip, auditBalance, auditPage });\n' + String.raw`
// Animations that never show: an !important declaration beats a running animation of the same property.
window.blockedAnimations = () => {
  const frames = new Map(), animated = [], important = [];
  const walk = (rules) => { for (const r of rules) {
    if (r.cssRules && !(r instanceof CSSKeyframesRule)) walk(r.cssRules);
    if (r instanceof CSSKeyframesRule) { const props = new Set(); for (const k of r.cssRules) for (let i = 0; i < k.style.length; i++) props.add(k.style[i]); frames.set(r.name, props); }
    else if (r.style) {
      const names = (r.style.animationName || '').split(',').map((s) => s.trim()).filter((s) => s && s !== 'none');
      if (names.length) animated.push({ sel: r.selectorText, names, order: animated.length });
      for (let i = 0; i < r.style.length; i++) { const prop = r.style[i]; if (r.style.getPropertyPriority(prop) === 'important') important.push({ sel: r.selectorText, prop }); }
    }
  } };
  for (const s of document.styleSheets) { try { walk(s.cssRules); } catch {} }
  const parts = (sel) => sel.split(',').map((x) => x.trim().replace(/\s+/g, ' '));
  const last = (part) => part.split(/[ >+~]/).pop();
  const out = [];
  const bare = (part) => part.replace(/\.(is|has)-[\w-]+/g, '').replace(/:(hover|focus[\w-]*|active)/g, '').trim();
  const present = (part) => { try { return !!document.querySelector(bare(part) || '*'); } catch { return false; } };
  // A later rule for the same selector with another animation replaces this one.
  const live = (a, pa) => !animated.some((b) => b.order > a.order && parts(b.sel).includes(pa) && !b.names.every((x) => a.names.includes(x)));
  for (const a of animated) for (const n of a.names) for (const prop of frames.get(n) || []) for (const imp of important) {
    if (imp.prop !== prop || !['transform', 'translate', 'rotate', 'scale', 'opacity'].includes(prop)) continue;
    const hit = parts(a.sel).some((pa) => present(pa) && live(a, pa) && parts(imp.sel).some((pi) => pi === pa || (last(pi) === last(pa) && !/[ >+~]/.test(pi))));
    if (hit) out.push({ animation: n, on: a.sel, property: prop, blockedBy: imp.sel });
  }
  return out.filter((x, i) => out.findIndex((y) => y.animation === x.animation && y.blockedBy === x.blockedBy) === i);
};
// Stylesheet rules that match an element and set a property, latest first, so a finding can name its cause.
window.rulesSetting = (el, prop, test = () => true, pseudo = /:(focus|focus-visible|hover|active)/g) => {
  const out = [];
  const walk = (rules) => { for (const r of rules) {
    if (r.cssRules && !(r instanceof CSSKeyframesRule)) walk(r.cssRules);
    if (!r.selectorText || !r.style) continue;
    const v = r.style.getPropertyValue(prop); if (!v || !test(v, r.style.getPropertyPriority(prop))) continue;
    for (const part of r.selectorText.split(',')) { try { if (el.matches(part.replace(pseudo, '').trim() || '*')) { out.push(r.selectorText.trim() + ' { ' + prop + ': ' + v + (r.style.getPropertyPriority(prop) ? ' !important' : '') + ' }'); break; } } catch {} }
  } };
  for (const s of document.styleSheets) { try { walk(s.cssRules); } catch {} }
  return out.reverse().slice(0, 2);
};
window.shortSelector = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + [...el.classList].slice(0, 2).map((c) => '.' + c).join('');
// Decorative video the visitor can still hover, cast or download.
window.liveBackgroundVideo = () => [...document.querySelectorAll('video')].filter((v) => !v.controls && (v.loop || v.muted || v.autoplay || v.hasAttribute('data-src')))
  .filter((v) => getComputedStyle(v).pointerEvents !== 'none' || !v.hasAttribute('disableremoteplayback')).map((v) => v.getAttribute('class') || v.currentSrc || 'video');
`;
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' });

async function page(width, height, delay = 0) {
  const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: width < 768 });
  await ctx.route('**/*', async (r) => {
    const u = new URL(r.request().url());
    if (u.origin !== origin && !u.protocol.startsWith('data')) return r.abort();
    if (delay && r.request().resourceType() === 'fetch') await new Promise((ok) => setTimeout(ok, delay));
    return r.continue();
  });
  const p = await ctx.newPage();
  p.errors = [];
  p.on('pageerror', (e) => p.errors.push(String(e.message).slice(0, 160)));
  p.on('console', (m) => m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text()) && p.errors.push(m.text().slice(0, 160)));
  return p;
}

// Routes: the ones given, or the start page plus one page per link pattern found on it.
let routes = given;
if (!routes.length) {
  const p = await page(1440, 900);
  await p.goto(base, { waitUntil: 'domcontentloaded' });
  const links = await p.$$eval('a[href]', (as) => as.map((a) => a.href));
  const seen = new Map([[new URL(base).pathname, new URL(base).pathname]]);
  for (const l of links) {
    const u = new URL(l); if (u.origin !== origin || /\.(pdf|jpe?g|png|webp|avif|mp4|xml|txt)$/i.test(u.pathname)) continue;
    const key = u.pathname.replace(/[-_][^/]*$/, '-*');
    if (!seen.has(key)) seen.set(key, u.pathname);
  }
  routes = [...seen.values()];
  await p.context().close();
}

const jobs = routes.flatMap((route) => widths.map(([w, h]) => ({ route, w, h })));
const report = [];
async function check({ route, w, h }) {
  const p = await page(w, h);
  const row = { route, size: `${w}x${h}` };
  try {
    await p.goto(new URL(route, base).href, { waitUntil: 'load', timeout: 20000 });
    await p.waitForTimeout(1200);
    await p.addScriptTag({ content: probes });
    // Height drift: total height while scrolling to the end should not change.
    row.heightDrift = await p.evaluate(async () => {
      const hs = []; const step = innerHeight * 0.8;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); hs.push(document.documentElement.scrollHeight); }
      scrollTo(0, 0); await new Promise((r) => setTimeout(r, 200));
      return Math.max(...hs) - Math.min(...hs);
    });
    if (row.heightDrift > 2) [row.driftCause, row.driftRules] = await p.evaluate(() => { const els = [...document.querySelectorAll('body *')].filter((e) => getComputedStyle(e).contentVisibility === 'auto'); return [[...new Set(els.map((e) => shortSelector(e)))].slice(0, 4), [...new Set(els.flatMap((e) => rulesSetting(e, 'content-visibility', (v) => v === 'auto').map((r) => r.split(' {')[0])))]]; });
    row.overflowX = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    row.layout = await p.evaluate(() => auditLayout()).catch((e) => [String(e)]);
    row.page = await p.evaluate(() => auditPage()).catch((e) => [String(e)]);
    // Hover and focus every element whose effect moves, scales or outlines it.
    const count = await p.evaluate(() => (window.__targets = hoverTargets().filter((el) => !el.closest('[hidden],[inert]') && !(() => { for (let a = el.parentElement; a; a = a.parentElement) if (a.getAnimations().some((x) => x.playState === 'running' && /transform|translate/.test(JSON.stringify(x.effect?.getKeyframes?.() || [])))) return true; return false; })())).length);
    row.clipped = [];
    for (let i = 0; i < Math.min(count, 60); i++) {
      const box = await p.evaluate((i) => { const el = __targets[i]; el.scrollIntoView({ block: 'center', inline: 'nearest' }); const r = el.getBoundingClientRect(); return r.width && r.height ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, i);
      if (!box) continue;
      if (w >= 768) await p.mouse.move(box.x, box.y);
      await p.waitForTimeout(140);
      const hit = await p.evaluate((i) => { const el = __targets[i]; const r = auditClip(el); const name = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('class') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40); if (!r.length) return null; const mover = ['translate', 'transform', 'scale'].map((pr) => rulesSetting(el, pr, (v) => v !== 'none', /$^/)[0]).find(Boolean) || null; return { el: shortSelector(el) + ' "' + name + '"', sel: shortSelector(el), anc: r[0].ancestor, ...r[0], mover }; }, i);
      if (hit) row.clipped.push(hit);
    }
    await p.mouse.move(0, 0);
    // Keyboard: does focus show, stay on screen and stay unclipped?
    await p.evaluate(() => { scrollTo(0, 0); document.activeElement?.blur(); });
    row.focus = { steps: 0, invisible: [], offscreen: [], clipped: [] };
    for (let i = 0; i < 25; i++) {
      await p.keyboard.press('Tab'); await p.waitForTimeout(90);
      const f = await p.evaluate(() => {
        const el = document.activeElement; if (!el || el === document.body) return null;
        const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
        const drawn = (s) => (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
        const ring = drawn(cs) || (!!el.parentElement && drawn(getComputedStyle(el.parentElement)));
        const name = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('class') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
        const cause = ring ? null : rulesSetting(el, 'outline', (v) => /none|^0/.test(v))[0] || rulesSetting(el, 'outline-style', (v) => v === 'none')[0] || null;
        return { name, cause, ring, onscreen: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth, clip: auditClip(el).length > 0 };
      });
      if (!f) continue; row.focus.steps++;
      if (!f.ring) { row.focus.invisible.push(f.name); if (f.cause) row.focus.cause = f.cause; }
      if (!f.onscreen) row.focus.offscreen.push(f.name);
      if (f.clip) row.focus.clipped.push(f.name);
    }
    row.blockedAnimations = await p.evaluate(() => blockedAnimations());
    row.liveVideo = await p.evaluate(() => liveBackgroundVideo());
    row.accent = await p.evaluate(() => { const sat = (c) => { const m = c.match(/\d+(\.\d+)?/g); if (!m) return 0; const [r, g, b] = m.map(Number); return Math.max(r, g, b) - Math.min(r, g, b); }; const c = [...document.querySelectorAll('a, button')].map((e) => getComputedStyle(e).backgroundColor).filter((c) => !/rgba\(0, 0, 0, 0\)|transparent/.test(c)).sort((a, b) => sat(b) - sat(a))[0]; return c || null; });
    // Balance is read at rest: back at the top, nothing focused or hovered, after headers settle.
    await p.mouse.move(0, 0); await p.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); }); await p.waitForTimeout(700);
    row.balance = await p.evaluate(() => auditBalance());
    // Improvement candidate: statistics set at body size, where big figures would carry the claim.
    if (w >= 768) row.smallFigures = await p.evaluate(() => [...document.querySelectorAll('main b, main strong, main span, main dd, main [data-count]')]
      .filter((e) => e.children.length === 0 && /^[+\-~]?\d[\d.,\s]*[%+kKmM]?$/.test(e.textContent.trim()) && e.textContent.trim().length >= 2 && e.getClientRects().length && parseFloat(getComputedStyle(e).fontSize) < 40 && !e.closest('time, table, .price, [class*="date"]'))
      .map((e) => `${e.textContent.trim()} (${Math.round(parseFloat(getComputedStyle(e).fontSize))}px)`).slice(0, 4));
    // Disclosure buttons: does opening one reveal anything?
    row.deadToggles = [];
    const toggles = await p.evaluate(() => [...document.querySelectorAll('button[aria-expanded="false"]')].filter((b) => b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden').map((b, i) => (b.dataset.ucheck = 't' + i)));
    for (const id of toggles.slice(0, 6)) {
      const visible = () => p.evaluate(() => [...document.querySelectorAll('a[href], button, input, [tabindex="0"], li, p')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(e).visibility !== 'hidden'; }).length);
      const before = await visible();
      await p.evaluate((id) => document.querySelector(`[data-ucheck="${id}"]`).scrollIntoView({ block: 'center' }), id);
      await p.click(`[data-ucheck="${id}"]`, { timeout: 2000 }).catch(() => {});
      await p.waitForTimeout(500);
      const state = await p.evaluate((id) => { const b = document.querySelector(`[data-ucheck="${id}"]`); const panel = b?.getAttribute('aria-controls') && document.getElementById(b.getAttribute('aria-controls')); const r = panel?.getBoundingClientRect(); return { open: b?.getAttribute('aria-expanded') === 'true', panelShown: panel ? r.height > 4 && getComputedStyle(panel).display !== 'none' && getComputedStyle(panel).visibility !== 'hidden' : null, name: (b?.getAttribute('aria-label') || b?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40), url: location.href }; }, id);
      if (state.open && (state.panelShown === false || (state.panelShown === null && (await visible()) <= before))) { row.deadToggles.push(state.name); [row.deadToggleSel, row.deadToggleFrom] = await p.evaluate((id) => {
        const b = document.querySelector(`[data-ucheck="${id}"]`); const panel = document.getElementById(b.getAttribute('aria-controls') || '');
        // The width from which the site itself hides the panel, read from its own media queries.
        let from = null;
        const walk = (rules) => { for (const r of rules) { if (r instanceof CSSMediaRule) { const m = r.conditionText.match(/min-width:\s*(\d+)px/); if (m && panel) for (const s of r.cssRules) { try { if (s.style?.display === 'none' && panel.matches(s.selectorText)) from = Math.max(from || 0, +m[1]); } catch {} } } if (r.cssRules && !(r instanceof CSSMediaRule)) walk(r.cssRules); } };
        for (const s of document.styleSheets) { try { walk(s.cssRules); } catch {} }
        return [shortSelector(b), from];
      }, id); }
      if (state.open) { await p.keyboard.press('Escape'); await p.click(`[data-ucheck="${id}"]`, { timeout: 1500 }).catch(() => {}); await p.waitForTimeout(300); }
      if (state.url !== p.url()) break;
    }
    // Filters: does changing one acknowledge the change before or while the list updates?
    const filters = await p.evaluate(() => [...document.querySelectorAll('[aria-pressed], [role="tab"], [role="radio"], input[type="radio"]')].filter((e) => e.getClientRects().length).map((e, i) => (e.dataset.ufilter = 'f' + i)));
    if (filters.length >= 2) {
      const pick = filters[Math.min(2, filters.length - 1)];
      await p.evaluate((id) => document.querySelector(`[data-ufilter="${id}"]`).scrollIntoView({ block: 'center' }), pick);
      await p.evaluate(() => { window.__mut = 0; window.__muts = []; new MutationObserver((m) => { window.__mut += m.length; m.forEach((x) => x.target.nodeType === 1 && window.__muts.push(x.target.parentElement || x.target)); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class', 'style'] }); });
      await p.click(`[data-ufilter="${pick}"]`, { timeout: 2000 }).catch(() => {});
      const ack = await p.evaluate(async () => { const seen = new Set(); for (let i = 0; i < 6; i++) { await new Promise((r) => setTimeout(r, 50)); document.getAnimations().forEach((a) => { const tg = a.effect?.target; if (!tg || !window.__muts.some((m) => m !== document.body && m !== document.documentElement && m.contains(tg))) return; const n = a.animationName || a.transitionProperty || a.effect?.getKeyframes?.().map((k) => Object.keys(k).join()).join() || 'anim'; seen.add(n); }); if (document.querySelector('[aria-busy="true"]')) seen.add('aria-busy'); } return { changed: window.__mut > 3, acknowledged: [...seen].filter((n) => !/^(color|background-color|border-color|outline.*|box-shadow)$/.test(n)).length > 0 }; });
      row.filter = ack;
      await p.click(`[data-ufilter="${filters[0]}"]`, { timeout: 2000 }).catch(() => {});
    }
    await p.screenshot({ path: join(out, `${route.replace(/\W+/g, '_') || 'index'}-${w}.png`), fullPage: false });
  } catch (e) { row.error = String(e.message || e).slice(0, 200); }
  row.consoleErrors = p.errors;
  await p.context().close();
  return row;
}
// Four pages at a time; results keep the route order.
const results = new Array(jobs.length);
let next = 0;
await Promise.all(Array.from({ length: Math.min(4, jobs.length) }, async () => { while (next < jobs.length) { const i = next++; results[i] = await check(jobs[i]); } }));
report.push(...results);

// Slow navigation: is the screen left empty while a same-site page loads, and does the last click win?
const nav = {};
{
  const p = await page(1440, 900, 1500);
  await p.goto(new URL(routes[0], base).href, { waitUntil: 'load' }); await p.waitForTimeout(1000);
  const links = await p.$$eval('header a[href], nav a[href]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))].filter((h) => h && !h.startsWith('#') && !/^(https?:|mailto:|tel:)/.test(h)));
  if (links.length >= 2) {
    await p.click(`a[href="${links[0]}"]`, { noWaitAfter: true }).catch(() => {});
    await p.waitForTimeout(700);
    nav.duringLoad = await p.evaluate(() => { const m = document.querySelector('main'); const r = m?.getBoundingClientRect(); return { mainOpacity: m ? +getComputedStyle(m).opacity : null, mainVisible: !!r && r.height > 50, busy: !!document.querySelector('[aria-busy="true"]') }; });
    await p.click(`a[href="${links[1]}"]`, { noWaitAfter: true }).catch(() => {});
    await p.waitForTimeout(4000);
    nav.clicked = links.slice(0, 2); nav.endedOn = new URL(p.url()).pathname;
    nav.lastClickWins = nav.endedOn.endsWith(links[1].replace(/^\.?\//, ''));
  }
  await p.context().close();
}
// Back: open an item from deep in a long page, go back, and compare the position.
{
  const p = await page(1440, 900);
  for (const route of routes) {
    await p.goto(new URL(route, base).href, { waitUntil: 'load' }); await p.waitForTimeout(900);
    const target = await p.evaluate(async () => {
      if (document.documentElement.scrollHeight < innerHeight * 3) return null;
      scrollTo(0, document.documentElement.scrollHeight * 0.45); await new Promise((r) => setTimeout(r, 600));
      const a = [...document.querySelectorAll('main a[href]')].find((x) => { const r = x.getBoundingClientRect(); const u = new URL(x.href, location.href); return r.top > 80 && r.bottom < innerHeight - 40 && r.width > 20 && u.origin === location.origin && u.pathname !== location.pathname && !x.target; });
      if (!a) return null; a.dataset.uback = '1'; return { y: scrollY };
    });
    if (!target) continue;
    await p.click('[data-uback]', { noWaitAfter: true }).catch(() => {});
    await p.waitForTimeout(2500);
    if (new URL(p.url()).pathname === new URL(route, base).pathname) continue;
    await p.goBack().catch(() => {}); await p.waitForTimeout(2500);
    const y = await p.evaluate(() => scrollY);
    nav.back = { route, before: Math.round(target.y), after: Math.round(y), restored: Math.abs(y - target.y) < 80 };
    break;
  }
  await p.context().close();
}
await browser.close();

await writeFile(join(out, 'report.json'), JSON.stringify({ base, routes, report, nav }, null, 2));

// Patch: CSS for the findings that have one mechanical fix. Paste it after the site's own styles and review it.
// Important declarations inside a cascade layer beat unlayered important ones, so the patch wins without a selector race.
const patch = [];
const once = new Set();
const add = (key, css) => { if (!once.has(key)) { once.add(key); patch.push(css); } };
for (const r of report) {
  if (r.focus?.invisible.length && r.focus.cause) {
    const ring = report.find((x) => x.accent)?.accent || 'currentColor';
    add('focus', `/* Focus: ${r.focus.cause.replace(/\*\//g, '')} hid every ring. Keep it hidden for mouse and touch, draw it inside for the keyboard. */\n@layer unsloppy-fix {\n  :focus:not(:focus-visible) { outline: none !important; }\n  :focus-visible { outline: 2px solid ${ring} !important; outline-offset: -3px !important; }\n}`);
  }
  for (const sel of r.driftRules || []) add('cv' + sel, `/* Height drift while scrolling: estimated sizes on ${sel}. */\n@layer unsloppy-fix { ${sel} { content-visibility: visible !important; contain-intrinsic-size: none !important; } }`);
  for (const c of r.clipped || []) if (c.sel && c.anc) add('clip' + c.sel + c.anc, `/* ${c.sel} is cut by ${c.anc} when it moves on hover. Keep the colour change, drop the movement there. */\n@layer unsloppy-fix { ${c.anc} ${c.sel}:hover, ${c.anc} ${c.sel}:active { translate: none !important; transform: none !important; scale: none !important; } }`);
  const [rw] = r.size.split('x').map(Number);
  if (r.deadToggleSel && rw >= 768 && !report.some((x) => x.route === r.route && x.size !== r.size && x.deadToggles?.length)) add('toggle' + r.deadToggleSel, `/* ${r.deadToggleSel} marks itself open at ${rw}px but its panel never shows. Hidden at desktop sizes; its links must stay reachable elsewhere, check that. */\n@layer unsloppy-fix { @media (min-width: ${r.deadToggleFrom || rw}px) { ${r.deadToggleSel} { display: none !important; } } }`);
  for (const v of r.liveVideo || []) add('video', `/* Background video: no pointer, so the browser shows no controls on hover. Also add to the markup: disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" */\n@layer unsloppy-fix { video[muted], video[loop], video[data-src] { pointer-events: none !important; } }`);
}
if (patch.length) await writeFile(join(out, 'patch.css'), '/* unsloppy patch, generated by check-site.mjs. Review before keeping. */\n\n' + patch.join('\n\n') + '\n');
const sitewide = new Set();
for (const r of report) {
  const bits = [];
  if (r.error) bits.push('error ' + r.error);
  if (r.heightDrift > 2) bits.push(`height drifts ${r.heightDrift}px while scrolling${r.driftCause?.length ? `. Cause: content-visibility: auto on ${r.driftCause.join(', ')}. Fix: content-visibility: visible on those (stability guide)` : ''}`);
  if (r.overflowX > 1) bits.push(`horizontal overflow ${r.overflowX}px`);
  if (r.layout?.length) bits.push(`layout ${r.layout.length}: ${JSON.stringify(r.layout[0]).slice(0, 90)}`);
  if (r.page?.length) bits.push(`page ${r.page.length}: ${[...new Set(r.page.map((x) => x.issue || x))].slice(0, 4).join(', ')}`);
  for (const c of r.clipped || []) { const need = Math.ceil(Math.max(...Object.values(c.edges || { x: 0 }))); bits.push(`hover clipped: ${c.el} by ${c.ancestor}, ${JSON.stringify(c.edges)}. ${c.mover ? `Moved by: ${c.mover}. ` : ''}Fix: inside ${c.ancestor}, change colour or border instead of moving (translate: none), or give ${c.ancestor} ${need}px of inner padding on that edge`); }
  if (r.focus?.invisible.length) bits.push(`focus invisible on ${r.focus.invisible.length}/${r.focus.steps}${r.focus.cause && !sitewide.has(r.focus.cause) && sitewide.add(r.focus.cause) ? `. Removed by: ${r.focus.cause}. Fix: limit it to :focus:not(:focus-visible) and draw :focus-visible { outline: 2px solid; outline-offset: -3px } (components guide)` : ''}`);
  if (r.focus?.offscreen.length) bits.push(`focus off screen: ${r.focus.offscreen.slice(0, 3).join(' | ')}`);
  if (r.focus?.clipped.length) bits.push(`focus clipped: ${r.focus.clipped.slice(0, 3).join(' | ')}`);
  for (const a of r.blockedAnimations || []) if (!sitewide.has(a.animation + a.blockedBy) && sitewide.add(a.animation + a.blockedBy)) bits.push(`animation "${a.animation}" on ${a.on} never shows: ${a.blockedBy} sets ${a.property} !important, which beats animations. ${/\.(is|has)-/.test(a.on) ? 'It runs on a state class, so the site means it to play: this is a defect, not a choice. Fix: remove that !important (or animate rotate/translate in the keyframes instead of transform) and check a frame mid-animation' : 'If the owner switched this animation off on purpose, replace the !important with animation: none and say so; otherwise remove the !important'}`);
  if (r.liveVideo?.length) bits.push(`background video still reacts to the pointer: ${r.liveVideo.slice(0, 2).join(' | ')}. Add pointer-events: none, disableremoteplayback and controlslist (components guide)`);
  if (r.deadToggles?.length) bits.push(`toggle marks itself open but shows nothing: ${r.deadToggles.join(' | ')}. Hide it at this size if its links are reachable elsewhere; otherwise make its panel open`);
  if (r.filter?.changed && !r.filter.acknowledged) bits.push('filter changes the list with no visible acknowledgement. Add a short shimmer over the real items (stability guide)');
  for (const x of r.balance || []) if (!sitewide.has('bal' + x.container + r.size) && sitewide.add('bal' + x.container + r.size)) bits.push(`${x.container} is off balance: ${x.left}px before "${x.first}", ${x.right}px after "${x.last}" (optical edges). Fix ${x.fix}`);
  if (r.smallFigures?.length) bits.push(`improvement candidate: figures set small, ${r.smallFigures.join(', ')}. Present them as two to four large cards (taste guide)`);
  if (r.consoleErrors?.length) bits.push(`console: ${r.consoleErrors[0]}`);
  console.log(`${r.route} @${r.size}: ${bits.length ? '\n  - ' + bits.join('\n  - ') : 'clean'}`);
}
// Site-wide navigation findings, listed like the others so they are fixed, not skipped.
const navBits = [];
if (nav.duringLoad && (nav.duringLoad.mainOpacity < 0.2 || !nav.duringLoad.mainVisible)) navBits.push('page goes EMPTY while the next one loads (1.5 s delay). Fix: keep the current page visible, dimmed to about 0.5 with aria-busy, until the new one is ready; never fade it out before the response (transitions guide, in-place navigation)');
if (nav.endedOn && !nav.lastClickWins) navBits.push(`two quick clicks end on ${nav.endedOn}: the FIRST click wins. Fix: number each navigation and drop any response that is not the latest; never ignore clicks while one loads (transitions guide)`);
if (nav.back && !nav.restored && !nav.back.restored) navBits.push(`Back from an item opened on ${nav.back.route}: position ${nav.back.before} -> ${nav.back.after}px. Fix: history.scrollRestoration = 'manual', save scrollY with history.replaceState before leaving, restore it on popstate (transitions guide)`);
if (navBits.length) console.log('site navigation:\n  - ' + navBits.join('\n  - '));
else if (nav.endedOn) console.log('site navigation: clean (no empty page while loading, last click wins' + (nav.back ? ', Back restores the position' : '') + ')');
if (patch.length) console.log(`patch with ${patch.length} mechanical fixes: ${join(out, 'patch.css')}. Append it to the main stylesheet, then fix the rest by hand`);
console.log(`full report: ${join(out, 'report.json')}`);
