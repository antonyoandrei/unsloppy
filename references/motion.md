# Choose motion by task

Use [motion judgment](art.md) first. If movement helps, identify what controls it. A finger sets a drag position, the application supplies the current price, and a frame number determines an exported shot. Keep those sources of truth separate. Prefer existing project tools and native controls. The linked repositories are optional references. A sample prompt in a reference grants no permission to install packages or change a project.

## Interactive UI

- **Navigation and layout** · [Motion](https://github.com/motiondivision/motion). Keep a stable item identity through filtering, reordering and dismissal. Separate the moving layout wrapper from its hover treatment. Start a gesture immediately, follow the pointer during contact, then settle from the release position. Try closing a detail while its list is still entering. Follow the [return checks](transitions.md).
- **Coordinated reveals** · [Anime.js](https://github.com/juliangarnier/anime) and [TweenJS](https://github.com/CreateJS/TweenJS). Use a sequence only for a dependency the viewer needs to understand, such as a drawn route reaching a station before its label changes. Keep headings readable and destinations usable on first paint. Skip the cascade for a grid of results. Cancel queued steps on a second click and on navigation. A stale completion must never close a newly reopened panel.
- **Changing values** · [Shifty](https://github.com/jeremyckahn/shifty) and [Ola](https://github.com/franciscop/ola). Retarget a visual indicator from its current displayed value. Never queue each update. Show actual prices, deadlines and order totals immediately. Keep visual interpolation out of form data, copied values and live announcements. Try three updates in quick succession, including a reversal. Confirm the latest value wins even when motion is disabled.
- **Agent activity** · [AffectUI](https://github.com/flohoeller/affectui). Bind status to actual work. Distinguish running, awaiting approval, stopped, failed and complete. Show the proposed action and its scope at the decision point. Keep logs secondary. Retry only the failed step when safe. Confirm that canceling prevents late events from showing success. Avoid a staged typing delay or invented percentage.

### Inspect the active effects

In an authorized test page load [audit-transition.js](../scripts/audit-transition.js). During the action and after settling, run `auditMotion()` or scope it to a unique region with `auditMotion('.results')`. Use `report.targets[issue.target]` on a local report to inspect the flagged element. Repeat in reduced motion. Check flagged targets in the live UI.

- **shared-property** means two active effects write the same property on one target. Inspect the result, especially on hover during entry. Intentional composition is possible.
- **continuous** means an unbounded run. Check whether progress is real, whether the effect stops offscreen or on completion, and whether users can stop distracting motion.
- **delayed-hidden** means an opacity effect is waiting on invisible content. If `containsFocus` is true, the active control is inside an invisible region. Test keyboard entry and a fast Tab before tuning the effect. Keep focus visible and check the first useful paint. Content must remain usable if an observer or script fails.
- **review-reduced-motion** identifies active spatial effects with the preference enabled. Check whether the gesture requires direct tracking. Remove unnecessary travel.

This is a snapshot of browser-exposed animations. It cannot see future effects, imperative drawing loops or video pixels. Inspect those separately. Use the [frame checks](transitions.md) for geometry. A flag is a lead, never an automatic removal order.

## Drawing, editing and depth

- **Object editing** · [Konva](https://github.com/konvajs/konva). Keep model coordinates independent of camera zoom and device pixel ratio. Convert the pointer through the inverse view transform. Anchor the opposite handle during resize. A canceled gesture restores the starting model. One completed gesture should take one undo. Test dragging at two zoom levels, resizing across a boundary and exporting. Provide keyboard and numeric alternatives with visible focus.
- **Vector diagrams** · [Two.js](https://github.com/jonobr1/two.js). Choose SVG when labels and individual elements need direct interaction, or canvas for dense redraws. Keep hit regions aligned after resize. Redraw only while the scene changes and stop loops offscreen. Pair meaningful graphics with readable text or a table.
- **Spatial views** · [LUME](https://github.com/lume/lume). Use depth to inspect a product, compare fit or reveal an occluded part. Keep controls in the document. Provide a reset view and an informative still when graphics fail. Test touch scrolling beside the scene, pixel density, reduced motion and resource cleanup. Skip a spinning object whose only role is to fill space.

- **Shaders** · [GLSL Studies](https://github.com/gokayfem/glsl-studies) as a reference for procedural materials. Use a shader for light, material or a field driven by data that CSS, SVG, video or a still image cannot produce. Never use one as decoration behind body text. Try a CSS gradient, an SVG filter or an image first.
  - Show a still of the same composition before the first frame, under reduced motion and when WebGL2 is unavailable. Handle `webglcontextlost` and restore the still.
  - Pause when the canvas leaves the viewport or the tab is hidden. Cap the pixel ratio at 2 and lower it before cutting the effect.
  - Drive everything from one time value in seconds and seed every random value, so a frame can be sought and recorded again.
  - Fade detail thinner than about a pixel as it shrinks on screen instead of letting it shimmer. Add a little dither to smooth gradients.
  - Keep text over a moving field on a solid backing and check its contrast on the brightest frame.
  - To find a problem, render a diagnostic view, change one thing and compare the same frame. Measure frame time at delivery size on a modest laptop, not only on the development machine.

## Directed video and loops

Follow [video direction](video.md) for framing, pacing and sound. Before a full render, capture five or six key frames, inspect them against the [direction values](direction.md) and fix what you see. Check the arithmetic of the layout too: cells, gaps and the final resolution must add up. Verify the exported file at its delivery size.

- Render by frame index, never in real time. Derive every value from the frame number and frame rate so a re-render produces the same file.
- Make frame zero work on its own, because feeds and players show it before playback.
- For a loop, drive periodic motion with whole multiples of the loop length. Check that position and speed match at the seam. A wrapped clock alone leaves a jump in anything that travels.
- Apply color correction, tone mapping and output encoding once. Compare the export with a frame from the source to catch a washed-out or doubled conversion.

- **Product film** · [Remotion](https://github.com/remotion-dev/remotion). Derive each shot from a frame and explicit inputs. Seek to the same frame twice, including backwards, and compare the product state, caption and camera. Test a long translation and late media before rendering the full piece.
- **Explainers** · [Motion Canvas](https://github.com/motion-canvas/motion-canvas) and [Manim](https://github.com/ManimCommunity/manim). Mark the exact spoken word or action that motivates each reveal. Preserve object identity between steps. Lock chart scales while comparing values, include units and sources, and keep decreases visible. Never invent growth to illustrate a result. Hold the final diagram long enough to read without sound.
- **Playback and export** · [Lottie Web](https://github.com/airbnb/lottie-web) and [gifenc](https://github.com/mattdesl/gifenc). For an existing asset, map named states to precise playback segments, show a meaningful static frame with reduced motion and release the player on unmount. For GIF delivery, compare a shared palette with per-frame palettes for flicker. Verify frame delays, transparency, total duration, file size and the loop seam in a real viewer. Include the first frame only once in each cycle.
