# State changes inside an open surface

Opening a dialog and changing a choice **inside** that dialog are separate interactions. Treat each visible state change as a small layout problem. Apply this to drawers, cards, product options, accordions, tabs, file pickers, form errors, carts, and asynchronous panels. Apply [motion judgment](art.md) before choosing an effect. Check existing transitions automatically, including ones you may simplify or remove.

## Find the transitions before editing
1. Inspect the render branches behind each control in scope. Trace conditional mounts, hidden attributes, display changes, keyed replacements, validation, loading, and removal. Search for shared components used on other screens. A transition bound to one handler may miss another path to the same state.
2. For each branch map **trigger → added or removed content → persistent wrapper → displaced sibling → scroll owner**. Check computed styles for both narrow and wide layouts. A centered dialog can move both edges. A full-height sheet can hide the same jump inside its scroll body.
3. Record what should stay fixed and what must interpolate. Test both directions. An opening animation, a fading label, a color transition, and a stable outer rectangle say nothing about the height of the live option group.
4. Choose the simplest intervention that matches the layout. Reserve space when it serves a purpose, such as a persistent status line or action bar. Avoid a tall empty placeholder. If resizing would displace a control or reading anchor, make that displacement continuous. When a stable layout already communicates the change, allow an instant update.

## Pattern A · Optional content under a persistent control
Keep the disclosure and one inner element mounted in both states. Bind data-open, aria-expanded, and inert to the same state. Keep the trigger outside the collapsible area. In React, use a stable wrapper outside the conditional branch. In HTML, remove the inert attribute to enable controls. The string "false" still makes a boolean attribute present.

```html
<button type="button" aria-expanded="false" aria-controls="extra">Collect in person</button>
<div id="extra" class="reveal" data-open="false" inert>
  <div class="clip"><div class="detail">Choose a location</div></div>
</div>
```

```css
.reveal {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 240ms ease-in-out;
}
.reveal[data-open="true"] { grid-template-rows: 1fr; }
.reveal > .clip { min-block-size: 0; overflow: hidden; }
.reveal .detail { padding-block: .5rem; }
@media (prefers-reduced-motion: reduce) {
  .reveal { transition: none; }
}
```

Use the existing control semantics. Exclusive delivery choices usually need radios, not a second toggle. Only use aria-expanded on an actual disclosure. Return focus to a sensible visible control before collapsing a focused subtree. Prevent hidden required fields from blocking submission and inactive controls from contributing stale values. Preserve intentional draft data. Keep padding, borders and gaps inside the clipped child so the closed track has no residual space. Allow enough room for focus rings. Avoid display:none, hidden, or removal until exit completes. Do not mount content only at the end of entry.

## Pattern B · Replacement or variable natural size
An open 1fr track does not interpolate between two arbitrary intrinsic sizes. For a changing upload summary, errors, late data, or switching forms, use [the measured wrapper](stability.md) around a permanent inner element, or the project's existing layout engine. Observe the content, animate the wrapper, and let siblings follow in normal flow. Do not change the wrapper key. Keep all size-producing gaps inside the measured box. Avoid observing a child whose height depends on that same animated parent.

In React, attach once in a layout effect to the stable ref before the first interaction and return the cleanup function. If a render replaces the entire region, lift the ref above it or capture the previous live size before commit, measure the target after commit, and interpolate before paint. For interrupted transitions, start at the visible size. Cancel stale completion callbacks. Do not combine a manual height animation and a second layout animation on the same axis.

For CSS-only requests preserve behavior. If conditional unmounting prevents CSS exit, explain which minimal structural change is needed and what is still unverified. Never claim a fade solved a size jump.

## Surface constraints
- Desktop dialog: interpolate the inner size. Let a centered outer shell follow naturally. Avoid independently animating offsets, headers, and action bars. Check whether centering moves the selected control too far. Keep the pointer target stable where possible.
- Short viewport or mobile sheet: respect max block size, keep header and actions reachable, constrain the scrolling body, and check its actual usable width. Do not animate the entire viewport. Measure what moves inside.
- Use matching paths, easing and base durations in both directions. Default to 240 ms ease-in-out. Avoid overshoot, delayed collapse, and arbitrary max-height tricks. Do not force motion when dimensions are already stable. Under reduced motion, settle immediately with the same final state and focus.

## Reproduce and verify
Use real interactions first. Wait for the opening animation and fonts to settle. Test at least one desktop and one narrow size plus a short viewport when height is capped. Exercise every affected branch in both directions and reverse a transition mid-flight. Test keyboard access, slow updates, reduced motion, clipping, focus, scroll anchoring, and the final reachable action. Recheck shared consumers. Use disposable fixtures for destructive flows. Never submit an order or send a file merely to test motion.

Load [audit-transition.js](../scripts/audit-transition.js) only in a local test context. Adapt the selectors. Each must match one persistent rendered element. Start the measurement before triggering a single reversible action. For keyboard or trusted pointer input, start capture in the test harness and dispatch the action during sampling. Observe state separately to confirm the intended branch actually ran.

```js
const report = await auditTransition({
  act: () => document.querySelector('[aria-controls="extra"]').click(),
  watch: [
    { selector: '#extra' },
    { selector: '.next-field', metric: 'top' },
    { selector: '.scroll-body', metric: 'clientWidth', expect: 'fixed' }
  ]
})
console.table(report.results)
```

- For a deliberately instant update, verify the resulting content, focus, scroll and stable neighbors. Use smooth expectations only for intended travel. A disappearing decorative layer needs no replacement.
- **jump** means nearly all travel happened in one frame or there were too few intermediate values. **drift** means a fixed anchor moved. Correct and repeat. Check height, width, or an edge of the displaced sibling, not opacity alone.
- **unchanged** is not proof of smooth motion. Confirm the branch, inspect another inner box, or verify that stable geometry is intentional. **missing** requires a persistent selector. **unsettled** needs a longer capture. **inconclusive** requires better sampling or a more meaningful target. **review** and **excursion** require checking the timeline for late snaps, direction changes, or overshoot.
- **interpolated** is evidence of intermediate geometry, not a quality guarantee. Inspect the frame trace for clipping, content popping, or layout that snaps under transforms. **reduced** is acceptable only with motion reduction requested. Check **review-reduced-motion** for unwanted travel. Match the final state to normal motion.
- Default sampling is 600 ms. Increase duration for async content. Use a foreground tab and stable scroll. Browser scroll anchoring can mask changes in viewport-relative top. Pair it with a height or scrollTop trace.

Report the specific branch, directions, sizes, and any unverified paths. Static screenshots, a passing initial layout audit, low layout shift metrics, or finding a CSS transition in source cannot establish that an interaction is smooth.

## Return to the opener

When a card, photo or preview expands, include the return in the first interaction pass. Inspect the component and the live UI to find each dismissal path. Record the trigger, item identity, thumbnail, focus, page and rail scroll positions before opening. If the design uses a simple dialog with no shared image, check its own exit, focus and scroll recovery. Do not invent a zoom effect.

1. Open from a normal grid and, where available, a scrolled row. Sample both directions on desktop and a narrow touch viewport. Repeat in a short viewport and a tall one, with classic and overlay scrollbars. Try each real exit, including close, backdrop, Escape, browser Back and swipe. Use actual input where possible. Record simulated gestures separately.
2. Repeat after changing a choice that resizes the panel, scrolling inside it until the photo is partly clipped, switching photos, rotating or resizing, and closing before entry finishes. Check an interrupted drag, a rapid reopen and reduced motion. Include an offscreen or removed origin when the flow permits it.
3. For a shared image, load [audit-transition.js](../scripts/audit-transition.js) in the foreground test page. With the detail open, run the following for each reversible action. The probe can match a unique visible image pair by current source. For repeated products, alternate resolutions or replacement nodes, pass unique selectors for photo and destination tied to the exact opener. Set flight to the selector of a temporary moving image if the implementation uses one. Use the same measurements around real input for gestures and keyboard paths.

~~~js
const result = await auditReturn({
  act: () => document.querySelector('dialog .close').click(),
  // photo: 'dialog .gallery img.current',
  // destination: '[data-item="42"] .thumbnail',
  // flight: '.moving-photo',
  duration: 700
})
console.log(result.status, result.gap)
~~~

The gap is the largest difference in CSS pixels between corresponding edges of the last visible moving frame and the settled destination. The default tolerance is 2 px. The probe measures centered, unpadded object-fit contain images and plain rectangles. Use equivalent painted bounds for cropped, off-center, rotated or canvas content. Pause at departure, midpoint and handoff. Inspect clipping, overlap, duplicate images, image identity, contrast, background flashes, blend modes and corners. Check a secondary photo against the original thumbnail. A geometry result alone cannot establish that the correct item was visible.

- **landed** needs a visual check of the handoff and confirmation that the original item, scroll and focus were restored. **reduced** permits an immediate return with reduced motion.
- **missed-target**, **jump**, **interrupted**, **handoff-shift** or **missing-destination** require investigation. A fade alone cannot pass for a visible shared return. **unsettled**, **inconclusive** and **review-reduced-motion** need a longer or clearer recording, or a motion fix. Never count them as a pass.
- Recompute the visible photo and the destination just before closing. Account for object fit, scroll clipping, hover, press scale, sticky headers, viewport changes and moving ancestors. Reverse from the current frame if interrupted. Keep one visible image throughout the transfer and restore the original immediately at handoff. Reuse the path and timing in both directions. If the origin is gone or fully hidden, use a short local fallback and restore focus to a useful control. Do not scroll the page to manufacture a target.
- Retest the original failure on the delivered version and add a regression case for the underlying pattern. Include any untested exit in the verdict.

## Navigation that swaps pages in place
When a script fetches the next page and swaps its content instead of a full load:

- Let the last click win. Give each navigation a number and drop any result that arrives after a newer one started. Never ignore clicks while a page loads.
- Keep the current page visible until the next one is ready, or replace it with a skeleton of the next page after about 300 ms. Never leave an empty main area with only the header.
- Save the scroll position in the current history entry before leaving, set `history.scrollRestoration = 'manual'`, and restore that position on Back. Return focus to the item that was opened when it still exists.
- On arrival, move focus to the new main heading or announce the page title, so keyboard and screen reader users know the page changed.
- Fall back to a normal page load when the request fails.

Test a slow response, two quick clicks on different links, Back after scrolling deep into a list and opening an item, and Back after a filter.
