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
