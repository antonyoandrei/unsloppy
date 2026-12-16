# Choose a workflow

Interpret the brief in its own language. Inspect the target, imports, lockfile, supplied media and available skills before choosing. Classify by what the audience must do or receive. A word like “animated”, “React” or “3D” alone cannot decide. Infer from the project when possible. Ask only if the answer changes the deliverable materially.

## Decision order

1. Preserve explicit constraints and the current stack. In review mode stop at findings. For a live defect reproduce it before picking an effect. If a static fix solves it, use the first row. For motion that is explicitly requested, preserve the intent with the least intrusive implementation.
2. Select one row per independently testable output. Read its linked local guide. The candidate column is a capability match. Prefer an existing equivalent. If the host exposes a matching specialist skill, read its entry point and apply only its relevant instructions within scope. For example, use a captions guide for subtitle timing and a render guide for export. Never infer that a package is an installed skill. If unavailable, use the local guide and available tools. Never claim an invocation you could not perform.
3. Start with the simplest viable method. Escalate only for the requirement in the second column when the simpler method falls short. Check dependency policy, license, runtime and platform before adding anything. Never bulk-install the catalog. Keep one owner per animated property and one clock per scene.
4. Work backward from delivery to prerequisites, then execute forward. Pass explicit artifacts between stages. Stop when the requested output passes the last column. Report missing evidence and blocked stages separately.

## Routes

| Key | Deciding requirement | First approach | Specialist candidate | Local guide | Proof |
| --- | --- | --- | --- | --- | --- |
| static | Decoration delays access or a stable layout solves the issue | Remove effect, reserve space | None | [Layout](stability.md) | Compare before and after with long content and reduced motion |
| resize | Conditional fields displace the active control | CSS grid or measured native resize | None | [Stability](stability.md) | Reverse mid-change and check footer, focus and scrollbar |
| return | A detail must land on the same live list item | Native transition with identity checks | Motion | [Return](transitions.md) | Scroll, recycle a card and rotate during close, skip flight if target is lost |
| gesture | Drag, interrupt and settle across layout changes | Pointer events and native animation | Motion | [Motion](motion.md) | Release outside, cancel and retry via keyboard |
| sequence | A DOM or SVG sequence has overlapping dependent cues | Web Animations timing | Anime.js | [Motion](motion.md) | Seek or interrupt without hiding essential text |
| tween | Existing CreateJS scene needs chained object tweens | Reuse its timeline | TweenJS | [Motion](motion.md) | Restart without duplicate callbacks |
| sample | A stream continuously changes the visual target | Sample latest target once per paint | Ola | [Motion](motion.md) | Reverse three times, keep actual values immediate |
| interpolate | A bounded numeric transition needs explicit easing and progress | Pure interpolation function | Shifty | [Motion](motion.md) | Check endpoints and cancellation against the owning clock |
| shader | Light, material or a data-driven field that CSS, SVG, video or a still cannot produce | CSS gradient, SVG filter or still image | [GLSL Studies](https://github.com/gokayfem/glsl-studies) | [Drawing](motion.md) | Compare with the still fallback, pause offscreen and measure frame time on a modest laptop |
| editor | People select, move or transform many objects | DOM or SVG handles | Konva | [Input](motion.md) | Zoom, resize, undo and compare exported coordinates |
| drawing | A procedural 2D scene needs interchangeable renderers | Inline SVG or Canvas | Two.js | [Drawing](motion.md) | Check labels and hit areas at two pixel densities |
| viewer | Inspect an existing model interactively in a document | Accessible still and controls | LUME | [Spatial](motion.md) | Check reset, touch scroll and graphics failure |
| model | Author geometry, materials, rigging or offline lighting | Reuse approved source assets | [Blender](https://github.com/blender/blender) | [Art](art.md) | Reopen export in target renderer and check scale, normals, textures and pivots |
| film | Frame-addressed product video with reusable data or variants | Existing video composition | Remotion | [Film](video.md) | Seek backward and compare the same frame and captions |
| explain | Narration controls a timed diagram or code walkthrough | Storyboard timed to voice | Motion Canvas | [Direction](video.md) | Scrub across cues and check silent comprehension |
| math | Mathematical transformations or plotted relationships carry the argument | Derive and verify key states | Manim | [Explainer](motion.md) | Check units, bounds and intermediate values against source |
| playback | Supplied Lottie composition needs state-driven playback | Static representative frame as fallback | Lottie Web | [Playback](motion.md) | Verify segments, teardown and reduced motion |
| gif | Explicit GIF delivery from rendered frames | Existing encoder | gifenc | [Export](motion.md) | Decode and check duration, palette, loop seam and file budget |

## Resolve collisions

- “Make the price smooth” on checkout means update the amount immediately. Use static for digit width changes. Only a separate trend indicator might need sample.
- A mobile sheet with pickup options starts with resize. Test return separately on dismissal. If the destination moved, remeasure by product ID at the last possible moment. If missing, dismiss in place and restore focus to a valid control. Do not animate toward cached coordinates.
- A React site with a supplied JSON animation needs playback after confirming its format. A recording of that same animation needs deterministic frame sampling. A GIF encoder consumes frames and cannot run a scene.
- An interactive configurator with a missing model needs model then viewer. Agree on units, origin, material support and asset budget before export. A rendered product film instead consumes a frame sequence with declared fps, alpha and color space. Skip the browser viewer.
- For a narrated proof inside a product film, generate the proof once with math and place its rendered clip in film. Keep the master frame rate and narration cues in the edit. Avoid a second timeline for a simple title.
## Specialist lookup

Use the host catalog and match descriptions to the current step. Respect explicit user choices and host rules. Load the narrowest applicable entry, run its verification, and return to the parent task. Never call unsloppy recursively.

- For UI polish, isolate the failed check first. Use a layout specialist for geometry, a typography specialist for unreadable hierarchy, an accessibility specialist for focus or semantics, and a motion specialist for interrupted transitions. Skip a second full redesign pass.
- For an existing video composition, look for entries that cover new compositions, media timing, subtitle layout and delivery. Use a migration entry only for an actual upgrade. For a finished clip that only needs trimming or encoding, use an available FFmpeg workflow directly.
- For missing stills or voice, use an available image or speech capability only if creation is in scope. Prefer supplied assets. Do not generate replacements to conceal missing inputs.
- A source repository is documentation. Invoke an installed skill through its host, a library through the project's code, and an external renderer through its supported interface. Check the actual version before using an API. If a specialist fails, preserve valid intermediate work and retry only the failed stage.
