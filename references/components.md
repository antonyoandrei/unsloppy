# Semantic components with a distinct identity

## Start with the contract
Identify the intent, minimum content, states, and elements that must stay put. Inspect the nearest existing component and preserve its API. For CSS and markup requests, leave data, business logic, permissions, events, routes, and dependencies alone. Preserve selectors and attributes used by tests or integrations.

## Structure that works without CSS
- Declare the document language, give each route a title, provide a skip link for repeated navigation, and use an identifiable main landmark and logical headings. Label multiple navigation regions distinctly. Use section for a topic, div for styling, and article for a self-contained unit.
- Use anchors with real href destinations and buttons with explicit types for actions. Avoid nested controls. A row containing independent actions should not become one large button. Preserve back navigation, opening in a new tab, and deep links.
- Use ul or ol and li for collections, tables with captions and associated headers for comparisons, and dl for attribute-value pairs. Give time a machine-readable datetime. Use meaningful alt text or an empty alt for decoration. Add figure and figcaption for contextual captions.
- Associate labels with controls. Use fieldset and legend for related choices. Consider details for simple disclosures and dialog for modal interactions. Add ARIA only for missing states or relationships. Inspect accessible names and roles in the accessibility tree.
- Reach for the platform before scripting it. Open dialogs and popovers with `commandfor` and `command`, or `popover` and `popovertarget`. Use `closedby="any"` on a dialog that is safe to dismiss with an outside click. Use meter for a value in a known range, progress for completion, output for a calculated result and datalist for suggestions that still accept free text. Check current browser support and keep a working fallback for anything new.
- In apps, prefer the system’s current components, such as tab bars, sheets and pickers. They update with the operating system. Rebuild only what the platform lacks.

## Build in layers
1. Define roles for surface, content, secondary text, border, focus, danger, and accent. Share type, radius, and spacing scales. Check light, dark, and forced-color contexts.
2. On raised buttons, separate the silhouette and focus outline from the interior face. Keep the outer geometry stable. Clip or move only the inner detail on press. Avoid automatic glints. Overlay a loading indicator in the same grid cell while preserving the name and dimensions.
3. Give names a flexible track. Reserve room for tools, values, or duration. Let text adapt before it pushes actions away. Optional help must not misalign fields in a row. A stepper needs stable touch targets and tabular digits.
4. Scope tokens and styles to the component root when embedding. Avoid global selectors, important overrides, and fixed text heights. Prefer native CSS, logical properties, grid, and flex before JavaScript geometry. Use :focus-within for group emphasis without removing individual focus. Never rely on hover for touch actions.
5. Keep hover, press and focus effects inside every ancestor that clips. Any `overflow` other than visible clips, and a horizontal scroller clips vertically too, so a chip that lifts 2 px inside a scrolling filter row loses its top. Inside such a container, change colour, background or border instead of moving or scaling, or give the container inner padding that covers the effect. Draw focus rings inside the control with a negative `outline-offset`, and show them for keyboard use only: `:focus-visible`, or a class set on Tab and removed on pointer down. Never remove focus rings globally. Find every affected element with `hoverTargets()` and check each one, hovered and focused for real, with `auditClip()` from the [layout script](../scripts/audit-layout.js).
6. Make background and decorative video inert: `pointer-events: none`, `disableremoteplayback` and `controlslist="nodownload nofullscreen noremoteplayback"`, with `muted`, `playsinline` and `aria-hidden="true"`. Otherwise the browser may show its own controls or a cast button on hover.
7. Tie visual details to a signal. Depth can identify a pressable surface, a reading pane, or the active tool. Provide an opaque alternative for reduced transparency and a motionless state change for reduced motion.

Use the [CSS pattern](../assets/controls.css) and [sample structure](../assets/controls.html) as internal references. Implement an original solution using the project’s own tokens and contracts. Do not copy these files into third-party projects.

## Acceptance checks
Navigate without a mouse, disable styles, and enlarge text. Focus a field, enter long content, display an error, activate twice, wait, cancel, and retry. Preserve the button name while pending and use the existing behavior to prevent duplicates. Flag missing logic when the scope is presentation only. Test a narrow panel inside a wide screen. Check that actions stay reachable and focus rings remain visible.
