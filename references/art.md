# Art direction and interaction

## Images
Describe the subject with a verb, an observable material, and a frame. Use references for specific qualities such as side lighting or type density. Lock lens, background, temperature, and scale for a series. Change one variable at a time and compare thumbnails together. Check hands, reflections, edges, and product fidelity. Keep logos and exact text editable.

For a mascot, test its silhouette at the actual display size. Fix the pivot and ground line. Align idle and action states. Inspect transparency on black and white and check for drift between frames.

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

### Verify the choice

Use the relevant [implementation checks](motion.md) for input, changing values, timelines and graphics. Keep the task usable when the animation library is missing or still loading.

- For retained motion, inspect the start, midpoint, handoff and settled state. Keep one owner per property. Match path, duration and easing in both directions. Interrupt from the visible value. Start with CSS and the project's existing timing. For size changes without an established timing, try 240 ms with symmetric ease-in-out and check the actual task.
- For simplification, verify the remaining cue still explains the change and the removed layers are gone on every entry path. For removal, check that completion, focus restoration, dismissal and input no longer depend on an animation event or timer. Remove dead styles, listeners and timers belonging only to that effect.
- Check keyboard, touch and reduced motion. Keep the final state readable without travel. Separate design judgment from measured facts. Report the meaningful before and after, including any regression you could not verify.

## 3D and games
Use depth when rotation, exploration, or play reveals something. Establish scale, pivot, and comparable views for a product. Inspect normals, silhouette, and generated geometry before preparing GLB. In Three.js fit the camera to the model bounds, manage pixel density, and release resources. Supply a static view and accessible controls.

Prototype one action, response, and retry before adding polish. Separate simulation from rendering. Test pause, focus loss, restart, narrow screens, and non-mouse input. If failure is unclear, improve visual or audio feedback before adding a tutorial.
