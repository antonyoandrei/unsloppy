# Art direction and interaction

## Images
Describe the subject with a verb, an observable material, and a frame. Use references for specific qualities such as side lighting or type density. Lock lens, background, temperature, and scale for a series. Change one variable at a time and compare thumbnails together. Check hands, reflections, edges, and product fidelity. Keep logos and exact text editable.

For a mascot, test its silhouette at the actual display size. Fix the pivot and ground line. Align idle and action states. Inspect transparency on black and white and check for drift between frames.

## Motion
Draw the start, middle, and end states. Animate the relationship between them. A menu’s origin should suggest where to close it. Keep a filter control still while affected results move. Give each property a single animation owner. Start with CSS. Use Motion for component continuity or GSAP for coordinated sequences when appropriate to the existing project.

Default to 240 ms, a symmetric curve, and a mirrored return path for size changes. Interrupt from the visible value. Reserve bounce for objects that suggest inertia. With reduced motion, preserve state and focus without travel. Test keyboard, touch, rapid reversal, and leaving the view. Clean up listeners and animations on unmount.

## 3D and games
Use depth when rotation, exploration, or play reveals something. Establish scale, pivot, and comparable views for a product. Inspect normals, silhouette, and generated geometry before preparing GLB. In Three.js fit the camera to the model bounds, manage pixel density, and release resources. Supply a static view and accessible controls.

Prototype one action, response, and retry before adding polish. Separate simulation from rendering. Test pause, focus loss, restart, narrow screens, and non-mouse input. If failure is unclear, improve visual or audio feedback before adding a tutorial.
