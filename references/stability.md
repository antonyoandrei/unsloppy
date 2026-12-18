# Size and scroll stability

For conditional content inside dialogs, forms, and other surfaces, first trace [state changes](transitions.md). Keep external margins on the wrapper when moving children into a new formatting context. Verify both resting sizes against the original. A smooth transition that adds an extra gap is still a regression.

For a header, main area, and footer that are direct children, adapt this foundation to the page root. Lock scroll only while a modal is open. Restore the original position and preserve scrollbar space.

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

Use overflow-y: auto with a stable gutter when only lateral movement matters. Choose svh for stability when mobile browser chrome changes size or dvh when the footer should follow the visible edge. In a bounded app panel, use minmax(0, 1fr) and min-block-size: 0 on the scrollable region.

## Scrollable panels

A reserved gutter can shift the visible content even with no scrollbar in sight. Compare inner controls with the fixed action row, including their outer right edges. Use the [layout probe](../scripts/audit-layout.js) with aligned pairs such as { aligned: [['.item', '.actions']] } when those elements share both edges. For a split action row compare the first and last controls to the corresponding edge of the content. Check each state at rest and during transitions.

Test a tall, narrow viewport with short content and a shorter one that must scroll. Cover classic scrollbars and overlay or hidden scrollbars. Verify that opening and closing preserves page width and scroll position, that the backdrop reaches the viewport edge, and that no empty strip separates the last field from the main action. Size a sheet to its content when suitable, cap it at the available height and let the middle scroll. Avoid fixed pixel compensation for a scrollbar whose width varies by platform.

## Intrinsic size changes

For a binary accordion, a grid transition from 0fr to 1fr with min-height: 0 and overflow: hidden on the child may be enough. Where supported, `interpolate-size: allow-keywords` on the root lets `block-size` transition to and from `auto` without measuring. Browsers without it change instantly, which is an acceptable fallback. For intrinsic changes between two auto sizes, measure the inner content. This example keeps the available width and animates height. For width, measure an inner element whose natural width is independent of the wrapper. Avoid measuring a child that depends on the animated axis. If width changes line wrapping, first establish the target width and measure the resulting height before animating both axes together.

```css
.variable { display: flow-root; padding: 0; border: 0; }
.variable > .content { display: flow-root; margin: 0; }
```

```js
function stabilize(wrapper, axis = 'height') {
  const inner = wrapper.firstElementChild
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const measure = node => node.getBoundingClientRect()[axis]
  let target = measure(inner)
  let animation
  const priorOverflow = wrapper.style.overflow
  function finish() {
    animation?.cancel()
    animation = undefined
    wrapper.style.overflow = priorOverflow
  }
  function update() {
    const nextSize = measure(inner)
    if (nextSize === target) return
    const start = animation ? measure(wrapper) : target
    finish()
    target = nextSize
    if (reduced.matches || Math.abs(start - target) < 0.5) return
    wrapper.style.overflow = 'clip'
    const current = wrapper.animate(
      [{ [axis]: start + 'px' }, { [axis]: target + 'px' }],
      { duration: 240, easing: 'ease-in-out' }
    )
    animation = current
    current.onfinish = () => { if (animation === current) finish() }
  }
  const observer = new ResizeObserver(update)
  observer.observe(inner, { box: 'border-box' })
  reduced.addEventListener('change', finish)
  return () => {
    observer.disconnect()
    reduced.removeEventListener('change', finish)
    finish()
  }
}
```

For loading, render the real component with placeholder content instead of a separate skeleton, so lines, media ratios and actions match the result and nothing moves when data arrives.

When a filter or sort changes a list in place, give the change a visible acknowledgement even if the data is already on the page. A short shimmer over the real items for about 300 to 450 ms works: draw it with a pseudo-element over each item, hide the item's content meanwhile and keep its box, so no geometry changes. Show it on the first render of the list too. Skip it under reduced motion and cancel its timer when the page or the filter changes again.

Give a filtered list a minimum height, such as `min-block-size: 75svh`, so the footer does not jump up when the results shrink to one or none.

Avoid `content-visibility: auto` on months, rows or the footer of a page that is only a few screens long. Its estimated `contain-intrinsic-size` differs from the real height, so the scrollbar and the footer move while the reader scrolls. Keep it for very long pages, with a measured size and the `auto` keyword so the browser remembers the real one.

Attach the observer before updating the list and preserve both nodes. Call the returned cleanup function on unmount. The underlying size stays automatic. Use a box free of transforms, collapsed margins, or constraints that change the final measurement. Keep floating menus and focus rings clear of the clipped area. For moving rows, preserve stable keys, animate positions with the project’s existing mechanism, and fade outgoing states without duplicating accessible controls. Disable interpolation during continuous dragging if resizing lags.
