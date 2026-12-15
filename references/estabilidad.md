# Tamaño y scroll

Para una página con cabecera, contenido principal y pie como hijos directos, adapta esta base al contenedor raíz. En un modal bloquea el scroll solo durante la apertura y restáuralo al cerrar, conservando el espacio del canal y la posición original.

```css
html { scrollbar-gutter: stable; overflow-y: scroll; }
body {
  margin: 0;
  min-block-size: 100vh;
  min-block-size: 100svh;
  display: grid;
  grid-template-rows: auto 1fr auto;
}
main { min-inline-size: 0; }
```

Usa overflow-y: auto con canal estable si solo importa evitar el desplazamiento lateral. Si el alto visible varía con las barras móviles, elige svh para priorizar estabilidad o dvh si el pie ha de seguir el borde visible. En un panel de aplicación de altura delimitada usa minmax(0, 1fr) y min-block-size: 0 en la zona desplazable.

Para un acordeón binario basta un grid con transición entre 0fr y 1fr e hijo con min-height: 0 y overflow: hidden. Si cambia un tamaño intrínseco entre dos valores auto, mide el contenido interior. Este ejemplo mantiene el ancho disponible y anima la altura. Para ancho utiliza width y un interior con tamaño natural independiente de la envoltura. No midas un hijo cuyo tamaño dependa del eje animado. Si el ancho cambia el ajuste de líneas, fija primero el ancho de destino y calcula la altura resultante antes de animar ambos ejes juntos.

```css
.variable { display: flow-root; padding: 0; border: 0; }
.variable > .contenido { display: flow-root; margin: 0; }
```

```js
function estabilizar(caja, eje = 'height') {
  const interior = caja.firstElementChild
  const reducir = matchMedia('(prefers-reduced-motion: reduce)')
  const medir = nodo => nodo.getBoundingClientRect()[eje]
  let destino = medir(interior)
  let animacion
  const recorte = caja.style.overflow
  function terminar() {
    animacion?.cancel()
    animacion = undefined
    caja.style.overflow = recorte
  }
  function actualizar() {
    const siguiente = medir(interior)
    if (siguiente === destino) return
    const desde = animacion ? medir(caja) : destino
    terminar()
    destino = siguiente
    if (reducir.matches || Math.abs(desde - destino) < 0.5) return
    caja.style.overflow = 'clip'
    const actual = caja.animate(
      [{ [eje]: desde + 'px' }, { [eje]: destino + 'px' }],
      { duration: 240, easing: 'ease-in-out' }
    )
    animacion = actual
    actual.onfinish = () => { if (animacion === actual) terminar() }
  }
  const observador = new ResizeObserver(actualizar)
  observador.observe(interior, { box: 'border-box' })
  reducir.addEventListener('change', terminar)
  return () => {
    observador.disconnect()
    reducir.removeEventListener('change', terminar)
    terminar()
  }
}
```

Monta el observador antes de actualizar la lista y conserva ambos nodos. Llama a la función devuelta al desmontar. El tamaño subyacente queda en auto. Usa una caja sin transformaciones, márgenes colapsados ni restricciones que modifiquen la medida final. Separa menús flotantes y foco del área recortada. Para cambios de filas visibles conserva claves estables, anima las posiciones con el mecanismo ya disponible en el proyecto y funde el estado saliente sin duplicar controles accesibles. Si el redimensionado continuo produce retraso, desactiva la interpolación durante el arrastre.
