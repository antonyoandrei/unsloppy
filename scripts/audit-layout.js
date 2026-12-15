// Ejecutar en el contexto de la página de prueba. Solo lee geometría y estilos.
// Ejemplo: auditLayout({ peers: ['.fila .boton'], fill: ['.campo input'] })
// Cada selector de peers representa un grupo de elementos de igual altura.
// fill compara el elemento con el ancho interior de su padre directo.
function auditLayout({ peers = [], fill = [], tolerance = 1 } = {}) {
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
