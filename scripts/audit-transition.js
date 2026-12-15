// Run in a foreground test page. The caller supplies one authorized, reversible action.
// Samples geometry only. No package dependencies, storage, network calls, or DOM writes.
async function auditTransition({ act, watch, duration = 600, tolerance = 1 }) {
  if (typeof act !== 'function' || !Array.isArray(watch) || !watch.length)
    throw Error('Provide an action and at least one watched box.')
  if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(tolerance) || tolerance < 0)
    throw Error('Use a positive sample duration and a nonnegative pixel tolerance.')
  const dimensions = ['height', 'width', 'top', 'left', 'right', 'bottom', 'clientWidth', 'scrollTop']
  const tracks = watch.map(({ selector, metric = 'height', expect = 'smooth' }) => {
    if (!selector || !dimensions.includes(metric) || !['smooth', 'fixed'].includes(expect))
      throw Error('Each track needs a selector, a geometry metric and a smooth or fixed expectation.')
    if (document.querySelectorAll(selector).length !== 1)
      throw Error('Choose a unique, mounted selector: ' + selector)
    return { selector, metric, expect, values: [] }
  })
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const times = []
  function sample(time) {
    times.push(time)
    for (const { selector, metric, values } of tracks) {
      // Re-query so replacement of a keyed element cannot hide a jump.
      const nodes = document.querySelectorAll(selector)
      const node = nodes[0]
      if (nodes.length !== 1 || !node.getClientRects().length) values.push(null)
      else {
        const rect = node.getBoundingClientRect()
        values.push(metric in rect ? rect[metric] : node[metric])
      }
    }
  }
  await sampleFrames(act, sample, times, duration)
  const gaps = times.slice(1).map((time, i) => time - times[i])
  const results = tracks.map(({ selector, metric, expect, values }) => {
    const report = { selector, metric, expect, from: values[0], to: values.at(-1) }
    if (values.includes(null)) return { ...report, status: 'missing' }
    const distance = Math.abs(report.to - report.from)
    const span = Math.max(...values) - Math.min(...values)
    const steps = values.slice(1).map((value, i) => Math.abs(value - values[i]))
    const peak = Math.max(...steps)
    const intermediate = new Set(values.filter(value =>
      value > Math.min(report.from, report.to) + tolerance &&
      value < Math.max(report.from, report.to) - tolerance).map(value => Math.round(value * 10))).size
    const sparse = times.length < 6 || gaps.some((gap, i) => gap > 70 && steps[i] > tolerance)
    let status
    if (expect === 'fixed' && span > tolerance) status = 'drift'
    else if (sparse) status = 'inconclusive'
    else if (expect === 'fixed') status = 'fixed'
    else if (span <= tolerance) status = 'unchanged'
    else if (distance <= tolerance) status = 'excursion'
    else if (distance <= 2 * tolerance) status = 'inconclusive'
    else if (steps.slice(-2).some(step => step > tolerance)) status = 'unsettled'
    else if (reduced) status = intermediate > 1 ? 'review-reduced-motion' : 'reduced'
    else if (peak >= distance * 0.8 || intermediate < 2) status = 'jump'
    else if (span > distance + tolerance || peak > distance * 0.5) status = 'review'
    else status = 'interpolated'
    return { ...report, status, intermediate, peak, span }
  })
  return { reduced, frames: times.length, results, times, samples: tracks.map(track => track.values) }
}

async function sampleFrames(act, sample, times, duration) {
  if (document.hidden) throw Error('Keep the test page in the foreground.')
  await new Promise((resolve, reject) => {
    function frame(time) {
      try {
        if (document.hidden) throw Error('Page hidden during measurement.')
        sample(time)
        if (times.length === 1) {
          const result = act()
          if (result && typeof result.then === 'function') result.catch(reject)
        }
        if (time - times[0] < duration) requestAnimationFrame(frame)
        else resolve()
      } catch (error) { reject(error) }
    }
    requestAnimationFrame(frame)
  })
}

// Compare the last painted frame to the live thumbnail after the overlay closes.
// Handles centered, unpadded object-fit:contain images and ordinary boxes.
async function auditReturn({ act, photo, destination, flight = photo, duration = 700, tolerance = 2 }) {
  if (typeof act !== 'function' || !Number.isFinite(duration) || duration <= 0 ||
      !Number.isFinite(tolerance) || tolerance < 0)
    throw Error('Provide an action, positive duration and nonnegative pixel tolerance.')
  function read(selector) {
    const nodes = selector instanceof Element
      ? (selector.isConnected ? [selector] : [])
      : document.querySelectorAll(selector)
    if (nodes.length > 1) throw Error('Use a unique selector: ' + selector)
    const el = nodes[0]
    if (!el || !el.getClientRects().length) return null
    const style = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    let w = r.width, h = r.height
    if (el instanceof HTMLImageElement && style.objectFit === 'contain') {
      if (!el.naturalWidth || !el.naturalHeight) return null
      const scale = Math.min(w / el.naturalWidth, h / el.naturalHeight)
      w = el.naturalWidth * scale
      h = el.naturalHeight * scale
    }
    const x = r.x + (r.width - w) / 2, y = r.y + (r.height - h) / 2
    let opacity = 1
    for (let parent = el; parent; parent = parent.parentElement)
      opacity *= Number(getComputedStyle(parent).opacity)
    const visible = opacity > 0.05 && style.visibility === 'visible' &&
      w > 0 && h > 0 && x < innerWidth && y < innerHeight && x + w > 0 && y + h > 0
    return { edges: [x, y, x + w, y + h], visible }
  }
  // Infer only an unambiguous pair. Repeated cards require the actual opener.
  if (!photo || !destination) {
    const panel = 'dialog[open], [role="dialog"], [aria-modal="true"]'
    const images = [...document.images].filter(el => read(el)?.visible)
    const details = images.filter(el => el.closest(panel) && (!photo || el.matches(photo)))
    const cards = images.filter(el => !el.closest(panel) && (!destination || el.matches(destination)))
    const matches = details.flatMap(detail => cards
      .filter(card => card.currentSrc && card.currentSrc === detail.currentSrc)
      .map(card => [detail, card]))
    if (matches.length !== 1) throw Error('Provide unique photo and destination selectors for the actual opener.')
    photo ??= matches[0][0]
    destination ??= matches[0][1]
    flight ??= photo
  }
  const times = [], samples = []
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  await sampleFrames(act, time => {
    const image = read(photo), proxy = flight === photo ? image : read(flight)
    const moving = proxy?.visible ? proxy : image
    const card = read(destination)
    if (!times.length && (!moving?.visible || !card))
      throw Error('Start with an open detail and a mounted, decoded destination.')
    times.push(time)
    samples.push({ moving: moving?.visible ? moving.edges : null, card: card?.edges,
      restored: !!card?.visible, duplicate: !!(proxy !== image && image?.visible && proxy?.visible) })
  }, times, duration)
  const end = samples.at(-1), last = samples.findLastIndex(s => s.moving)
  const path = samples.slice(0, last + 1)
  const error = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])))
  const gap = end.card ? error(path.at(-1).moving, end.card) : null
  const distance = end.card ? error(path[0].moving, end.card) : null
  const steps = path.slice(1).map(({ moving }, i) =>
    moving && path[i].moving ? error(moving, path[i].moving) : 0)
  const peak = Math.max(0, ...steps)
  let status
  if (!end.restored) status = 'missing-destination'
  else if (end.moving || samples.length - last < 3) status = 'unsettled'
  else if (path.some(s => !s.moving || s.duplicate)) status = 'interrupted'
  else if (samples.slice(last + 1).some(s => !s.restored || error(s.card, end.card) > tolerance))
    status = 'handoff-shift'
  else if (reduced) status = last > 1 && peak > tolerance ? 'review-reduced-motion' : 'reduced'
  else if (distance <= tolerance || times.some((t, i) => i && i <= last + 1 && t - times[i - 1] > 70))
    status = 'inconclusive'
  else if (gap > tolerance) status = 'missed-target'
  else if (peak > distance * 0.5 || steps.filter(v => v > 0.1).length < 2) status = 'jump'
  else status = 'landed'
  return { status, gap, peak, reduced, times, samples }
}

// Observe browser-managed effects without changing playback or reading page copy.
function auditMotion(selector) {
  const roots = selector === undefined ? [document.documentElement] : document.querySelectorAll(selector)
  if (roots.length !== 1) throw Error('Choose a unique motion region.')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const targets = new Map(), owners = new Map(), issues = []
  const metadata = new Set(['offset', 'computedOffset', 'easing', 'composite'])
  const spatial = /^(transform|translate|scale|rotate|perspective|offsetDistance|clipPath|width|height|top|left|right|bottom|inset|margin|padding|blockSize|inlineSize|gridTemplate)/
  let count = 0
  for (const animation of roots[0].getAnimations({ subtree: true })) {
    const effect = animation.effect
    const node = effect?.target
    if (!node || animation.playState !== 'running' || animation.playbackRate === 0) continue
    const timing = effect.getComputedTiming()
    if (!targets.has(node)) targets.set(node, targets.size)
    const id = targets.get(node)
    const pseudo = effect.pseudoElement || ''
    const keys = new Set(effect.getKeyframes().flatMap(frame =>
      Object.keys(frame).filter(key => !metadata.has(key))))
    const info = { target: id, tag: node.localName, pseudo, properties: [...keys] }
    count++
    if (timing.iterations === Infinity) issues.push({ ...info, issue: 'continuous' })
    // Fill backwards can apply an invisible frame before the active interval.
    if (typeof timing.localTime === 'number' && timing.localTime < timing.delay) {
      if (keys.has('opacity') && Number(getComputedStyle(node, pseudo || null).opacity) === 0)
        issues.push({ ...info, issue: 'delayed-hidden', containsFocus: !pseudo && node.matches(':focus-within') })
      continue
    }
    if (timing.progress == null) continue
    if (reduced && timing.activeDuration > 1 && info.properties.some(key => spatial.test(key)))
      issues.push({ ...info, issue: 'review-reduced-motion' })
    for (const property of keys) {
      const key = JSON.stringify([id, pseudo, property])
      if (owners.get(key) === 1) issues.push({ target: id, pseudo, property, issue: 'shared-property' })
      owners.set(key, (owners.get(key) || 0) + 1)
    }
  }
  // IDs index this call's element array. Keep DOM references out of serialized reports.
  const report = { reduced, count, issues }
  Object.defineProperty(report, 'targets', { value: [...targets.keys()] })
  return report
}
