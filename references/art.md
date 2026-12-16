# Art direction and interaction

## Images
Describe the subject with a verb, an observable material, and a frame. Use references for specific qualities such as side lighting or type density. Lock lens, background, temperature, and scale for a series. Change one variable at a time and compare thumbnails together. Check hands, reflections, edges, and product fidelity. Keep logos and exact text editable.

For a mascot, settle personality, proportions and materials before generating poses, then keep them fixed while exploring expressions and angles. Prove it in real compositions such as a poster, a screen or an empty state. Test its silhouette at the actual display size. Fix the pivot and ground line. Align idle and action states. Inspect transparency on black and white and check for drift between frames.

## Isometric technical drawings
Use an isometric drawing when someone has to understand how something is put together: the layers of a system, the parts of a device, the floors of a building or the path data takes between services. Skip it when a list, a table or a flat diagram already answers the question, and never use it as hero decoration.

- Draw only what is real. Take every part, connection and label from the source, the code or the product. Leave out parts the explanation does not need. Never invent a component to fill the composition.
- Keep a model in units and project it at render time. True isometric puts the axes at 30 degrees: screen x = (x − y) · cos 30° · s and screen y = (x + y) · sin 30° · s − z · s. Use 2:1 when lines must stay crisp on a pixel grid. Choose one and keep every part in it.
- Paint back to front by x + y + z, or split parts into layers, so nothing overlaps in the wrong order.
- Light from one direction. Derive the top, left and right faces of each part from one base color with fixed steps: top lightest, one side darker, the other darkest. Keep most parts neutral and give the part being explained the only accent.
- Use a heavier stroke for outlines and a lighter one for inner edges. Keep strokes constant when the drawing scales.
- Keep labels horizontal and selectable, outside the slanted faces, joined to their part by a leader line. Print text on a face only when it is a marking on the real object.
- For an exploded view, separate parts along one axis with equal gaps and dashed guides showing where each one returns.
- Group each part in the SVG with an id, a title and a description. Highlight a part and its label together on hover and focus. Offer the same parts as a keyboard-reachable list. Show a complete static view by default. With reduced motion, switch between assembled and exploded states without the travel.
- Check at the delivery size: same angle on every part, no colliding labels, readable small text and a structure that matches the source.

## Motion judgment

Start with the task. Fix unstable sizing, missing feedback or unclear hierarchy before considering movement. Include hover, scroll reveals, page entry, loading, repeated list updates and dismissal. Treat each layer separately. A useful panel transition can contain three unnecessary effects.

### Compare the same action

Use the same content, starting scroll position, viewport and input. Record the current behavior before editing. In a disposable preview, try immediate feedback and the smallest cue that might help. Isolate the effect being judged. Disabling every animation can break a close handler or change the interaction. If a variant cannot be run, label it as a design judgment.

Ask what the person can now locate, predict or do sooner. Can they keep reading, act again immediately and tell which item changed? Repeat at normal working speed and reverse halfway. A delay that feels small once can dominate a search or a sequence of edits. Prefer the least movement that preserves the benefit. Respect a deliberate expressive brief and the user's stated preferences.

| Decision | Evidence | Example |
| --- | --- | --- |
| Animate or keep | An instant change loses the relationship between states, displaces the next action abruptly, or disconnects a gesture from its object. | A sheet follows a finger. A disclosure moves the next field continuously while the trigger stays put. |
| Simplify | The relationship is useful but multiple cues compete, the route is longer than necessary, or the next input has to wait. | Keep one photo returning to its card. Drop the bounce, staggered captions and simultaneous page zoom. |
| Remove or skip | The static state is equally legible and usable. Motion hides information, repeats on routine input or distracts from the task. | Show search results together. Remove repeated row entrances, a drifting hover target or a decorative counter roll. Keep the live count, focus ring and selected state. |

### Useful idea, broken execution

A product detail can help people find their place in a dense grid. Before a repair, scrolling inside the detail might make the photo dissolve over the page heading while its thumbnail is already visible. After a successful repair, one photo returns to the exact card, even after an option changes the panel height. The reader can resume scanning from that card. Keep the relationship and fix the handoff. A generic zoom on every card has to earn its place separately.

When a shared return is warranted, follow the [return checks](transitions.md). If there is no visible destination, prefer a local close and restore context. Never invent a destination. Avoid deleting useful motion to hide a geometry failure. Equally, a perfect landing cannot justify a distracting effect.

### Make retained motion feel physical

- Fix the geometry before animating. Nested corners should be concentric: the inner radius equals the outer radius minus the padding. Counters and prices use tabular figures so the width holds while values change.
- Give each component one verb. A button presses, a tab slides, a switch flips, a slider magnifies while held. One focal action per beat reads as crafted. Everything bouncing at once reads as generated.
- Use springs for objects tied to a gesture or landing in place: tight and without lag while tracking a pointer, at most one subtle overshoot on landing, softer for large panels. Keep symmetric timing for layout reflow so both directions match. Record stiffness and damping in the project’s [direction values](direction.md) rather than describing a feeling. For a liquid wobble, give the horizontal and vertical axes slightly different frequencies so they fall out of step.
- Never swap a label at the midpoint of a transition. Layer both states and crossfade them in the same space.
- Grow surfaces from what opened them. A search field expands into its filters and suggestions, a menu opens its submenu along the hierarchy, a stack of notifications fans out into a list, a bar widens into its menu. The source stays recognizable throughout.
- Move related parts as one object. When a preset changes a date range, the fill and both handles travel on the same spring and the color follows a little later, so one change reads as one movement instead of four. An active tab and its panel can share one continuous outline whose corners reshape while it is dragged.
- Morph feedback in place. A copy icon becomes a check with a short “Copied” label, a confirmation arrives with a slight scale and blur settling to sharp. Avoid a bare instant swap and a celebration that blocks the next action.
- Let a selection tint its context when that clarifies where someone is, such as the active section’s accent reaching the surrounding grid. Keep it to the selected state.
- Watch for the common generated tells: a slide-up fade on every element, a pulsing glow, an endless drifting loop and a counter that shifts the layout. Two of them in one component means strip it back.

### Verify the choice

Use the relevant [implementation checks](motion.md) for input, changing values, timelines and graphics. Keep the task usable when the animation library is missing or still loading.

- For retained motion, inspect the start, midpoint, handoff and settled state. Keep one owner per property. Match path, duration and easing in both directions. Interrupt from the visible value. Start with CSS and the project's existing timing. For size changes without an established timing, try 240 ms with symmetric ease-in-out and check the actual task.
- For simplification, verify the remaining cue still explains the change and the removed layers are gone on every entry path. For removal, check that completion, focus restoration, dismissal and input no longer depend on an animation event or timer. Remove dead styles, listeners and timers belonging only to that effect.
- Check keyboard, touch and reduced motion. Keep the final state readable without travel. Separate design judgment from measured facts. Report the meaningful before and after, including any regression you could not verify.

## Visual techniques
Use these only when they serve the direction. Check each one at the delivery size, in both color schemes and with reduced motion.

- **Text over color.** Lowering opacity mixes text with whatever sits behind it and turns colored surfaces gray. For secondary light text on a colored or dark surface, use a translucent white with `mix-blend-mode: plus-lighter`: it lightens the color beneath and keeps its hue. On light surfaces, derive a solid color with `color-mix(in oklch, var(--ink) 65%, var(--surface))` instead of lowering opacity. Measure the contrast of the rendered pixels, because checkers cannot compute blended colors.
- **Crossfades without a dip.** Two overlapping layers that fade with opacity look darker in the middle. Put `mix-blend-mode: plus-lighter` on both layers, inside a parent with `isolation: isolate`, so the total brightness stays constant.
- **Image that opens as you scroll.** Give a tall section `view-timeline-name: --reveal` and pin the image inside it with `position: sticky`. Animate the image from `clip-path: inset(18% 28% round 24px)` to `inset(0 round 0)` with `animation-timeline: --reveal` and `animation-range: contain 0% contain 60%`, so it opens while the section covers the screen. Animate `clip-path`, `transform` and `opacity`, never width or height. Keep the headline outside the clip. Show the final state under reduced motion and when `@supports (animation-timeline: view())` fails. Never change the scroll speed.
- **Reveal on scroll.** For a single focal element, `animation-timeline: view()` with `animation-range: entry 20% entry 80%` replaces an observer script. Reveals on every section are a generated tell.
- **Colored shadow from an image.** Repeat the image in a pseudo-element with `background: inherit`, blur and saturate it, and place it behind the element inside `isolation: isolate`. Use it on one object.
- **Fade into the page.** Use `mask-image: linear-gradient(to bottom, #000 60%, transparent)` on the image instead of laying a gradient over it, which tints it.
- **Glass.** Reserve translucent material for controls that float over moving content. Check contrast over the busiest content beneath, keep at least 8 px between adjacent glass controls, avoid glass on glass and provide an opaque surface for reduced transparency and forced colors.
- **Grain and dither.** Add a small tiled noise texture at low opacity to large gradients to prevent banding and give the surface a material.
- **Logo rows.** Equal heights let wide wordmarks dominate and equal widths shrink compact marks. Size each logo by visual area, with width proportional to the square root of its aspect ratio, then adjust by eye.

## 3D and games
Use depth when rotation, exploration, or play reveals something. Establish scale, pivot, and comparable views for a product. Inspect normals, silhouette, and generated geometry before preparing GLB. In Three.js fit the camera to the model bounds, manage pixel density, and release resources. Supply a static view and accessible controls.

Prototype one action, response, and retry before adding polish. Separate simulation from rendering. Test pause, focus loss, restart, narrow screens, and non-mouse input. If failure is unclear, improve visual or audio feedback before adding a tutorial.

## Sound in interfaces
Add sound only where it confirms something the eye can miss, such as a completed payment, a toggle on a touch surface or an error. Keep cues short, quiet and consistent in pitch and timbre across the product. Follow system mute and offer a way to turn them off. Never rely on sound alone.
