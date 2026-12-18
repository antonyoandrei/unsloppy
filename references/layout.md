# Layout and forms

## Consistency across screens
Inspect two adjacent views before changing one. Identify the container, gutters, maximum widths, label baselines, action column, and control heights. Reuse shared components. Keep headings, navigation, and equivalent actions aligned across steps and tabs when the content permits. Fix the outlier when the rest of the system already works.

- Respond to container space. Reduce columns before squeezing labels, icons, or touch targets. Preserve reading order and tab order when stacking. Give equivalent components consistent breakpoints.
- Let the main field take the flexible track beside a secondary action. Give peer actions equal width. In a compact card, mobile form, or dialog, let a sole primary action reach the inner edge. Preserve safe margins. Avoid stretching icon buttons, inline links, or short actions across a desktop screen.
- Balance a row of controls inside a drawn container, such as a pill navigation bar, by its optical edges: the ink of a text link against the visible edge of a filled button, counting about half of the button's side padding as inset. Adjust the container's outer padding on each side, not the gaps between items. Check it with `auditBalance()` from the [layout script](../scripts/audit-layout.js) at each desktop width.
- An empty grid cell in an incomplete collection may be intentional. Avoid enlarging a single card out of proportion. Test odd counts and the last item.
- Share tracks for avatars, text, amounts, and actions across similar rows. Match icon sizes, image frames, padding, and minimum height. End-align amounts with tabular digits. Equalize sibling cards by row and anchor their footers while letting the body grow. For comparisons use subgrid or a semantic table.
- Test one- and three-line titles, longer translations, errors, and missing data. Let the tallest item set the height when peers must match. Never crop names, errors, or prices for symmetry. For long lists with variable details, align summaries and allow expansion.

## Custom controls
Give inputs, textareas, selects, checkboxes, radios, search, and buttons a coherent visual language. Share typography, radius, height, border, surface, spacing, focus, and icon alignment. Style native controls. Use accent-color where sufficient. Style a select with `appearance: base-select` where supported and keep the native fallback. Let a textarea grow with `field-sizing: content` between a minimum and maximum height. Preserve a visible indicator in forced colors when replacing a dropdown arrow. Avoid recreating a native picker with divs. A custom combobox requires keyboard behavior, an accessible name, expanded state, active option, and Escape.

Provide an associated visible label and appropriate name, type, autocomplete, and inputmode. Treat the placeholder as an example. Preserve password managers, autofill, selection, paste, screen readers, and Enter submission. Check empty, filled, hover, focus-visible, read-only, disabled, error, autofill, and pending states. Connect errors through aria-describedby and aria-invalid where applicable. Pair color with another signal. Keep border width stable on focus. Reserve room for icons and predictable messages.

## Mobile
Full width addresses alignment. Focus zoom is a separate concern. On mobile, particularly iOS Safari, start with a computed font size of at least 16 CSS pixels for editable fields and selects. Avoid scaling them with transforms. Preserve manual zoom. Avoid maximum-scale=1 and user-scalable=no. Set width=device-width and initial-scale=1.

Check that the on-screen keyboard leaves the field, error, and final action accessible. Scroll only as far as necessary. For a fixed bottom bar, reserve its height and safe-area-inset-bottom. Prefer normal flow if the bar obstructs the form. Test landscape, cutouts, and native date controls. Distinguish viewport emulation from testing on real iOS hardware.

Make touch screens behave like a native app:
- Wrap hover styles in `@media (hover: hover) and (pointer: fine)` so they do not stick after a tap.
- Give pressed feedback on pointer down and set `touch-action: manipulation` on tappable controls. Remove `-webkit-tap-highlight-color` only where a custom pressed state replaces it.
- Size app shells with `dvh` and a first-screen hero with `svh`, so the browser bar does not resize it while scrolling.
- Set `overscroll-behavior: contain` on inner scroll areas. Use `none` on the page only when the app owns pull to refresh.
- With `viewport-fit=cover`, pad edges with `env(safe-area-inset-*)`.
- Use `touch-action: pan-y` on a horizontal carousel so vertical scrolling still works.
- Apply `user-select: none` to controls a long press would select, never to content.
- Provide a `theme-color` meta tag for each color scheme.
- The iOS keyboard does not resize the layout. A fixed bottom bar ends up behind it. Keep the action in normal flow while typing, or position it from `visualViewport`.

## Adaptable CSS
Apply these classes to the form container, field row, wrapping labels, and controls. Match project tokens. Share the action row and stack it when two labels no longer fit.

```css
.u-form { container-type:inline-size; inline-size:100%; min-inline-size:0; }
.u-form, .u-form * { box-sizing:border-box; }
.u-fields, .u-actions {
  display:grid; gap:0.75rem;
  grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));
}
.u-actions { grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr)); }
.u-field { display:flex; flex-direction:column; gap:0.375rem; min-inline-size:0; }
.u-control, .u-action {
  min-inline-size:0; inline-size:100%; min-block-size:max(44px,2.875rem);
  border:1px solid var(--border,currentColor); border-radius:var(--radius,0.5rem);
  background:var(--surface,Canvas); color:var(--ink,CanvasText);
  padding:0.625rem 0.875rem; font:inherit; font-size:max(1rem,16px);
  line-height:1.35; overflow-wrap:anywhere;
}
.u-action { background:var(--ink,CanvasText); color:var(--surface,Canvas); }
.u-form :focus-visible { outline:3px solid var(--focus,Highlight); outline-offset:2px; }
textarea.u-control { resize:vertical; min-block-size:7rem; }
.u-cards { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,16rem),1fr)); gap:1rem; }
.u-card { display:flex; flex-direction:column; min-inline-size:0; overflow-wrap:anywhere; }
.u-card > footer { margin-block-start:auto; }
@container (max-width: 24rem) {
  .u-fields, .u-actions { grid-template-columns:minmax(0,1fr); }
}
```

When label line counts differ, use a shared subgrid track or switch to one column. Do not apply u-control to checkboxes, radio buttons, or hidden inputs. Allow a row to grow for multiline buttons. See the [control example](../assets/controls.html) and its [scoped CSS](../assets/controls.css).

## Verification
Compare 320, 390, 768, and 1440 px, both sides of each breakpoint, and enlarged text. Compare coordinates relative to the same container with one pixel of rounding tolerance. Use the [optional layout check](../scripts/audit-layout.js) on homogeneous groups. Verify tab order, focus, contrast, and zoom manually. The script cannot certify accessibility.
