---
name: unsloppy
description: Design, implement, and review websites, apps, semantic HTML and CSS components, portfolios, SEO, GEO, AEO, product demos, and video. Use for finishing and verifying interfaces, UX audits, unnecessary controls, executive change reports, generic AI layouts, repetitive copy, responsive forms, layout shifts, image returns, shared element transitions, dialog resizing, conditional fields, option changes, visual direction, brand identity, typography and font choice, dark mode, mobile touch behavior, CSS visual effects, shaders, isometric technical drawings, motion design, unnecessary animation, interactive graphics, data visualization, GIF export, audio, 3D, interactive experiences, tool selection for motion and graphics, Blender asset workflows, explainers, and video rendering.
---
# unsloppy

Make the first screen or shot show something specific to this project. Use the language of the brief for the work you deliver.

## First use and onboarding
When asked to install, set up, or explain the skill for a project, follow [the onboarding guide](references/onboarding.md) after checking installation status. Explain the most relevant modules in the user’s language. Skip the introduction on ordinary tasks. If a concrete task accompanies the setup request, do the task and keep the introduction brief.

## Scope first
Preserve user capabilities and explicit requirements. For structure and CSS requests, leave data, handlers, business logic, routes, and public APIs intact. Prefer native features over new dependencies. Explain any limitation that would require behavior changes. Use the references to guide an original implementation that fits the project.

## Select the workflow
For every task, identify the deliverable, who controls change (user, data or timeline), and the observable acceptance test. For ordinary layout, copy, accessibility or discovery work go straight to the relevant guides below. For motion, live data, graphics, editing surfaces, 3D assets, video or export, use the [workflow selector](references/routes.md) before choosing dependencies. Apply its decision order even when the user gives no tool name. Combine stages only when one produces a required input for another. Keep this selection internal unless a tradeoff affects delivery.

## Decide what belongs before polishing it
For each section, control, instruction, or proposed addition in scope, identify the user's goal here. Try the task without it. What decision, capability, understanding, or protection would the user lose? Trace the effect beyond the click. A working toggle can still be a distraction.

When implementing a cleanup, remove interactions that only stage a sample or repeat an obvious action and add no value here. Remove their prompts, unused local state and styles, then close the gap. Keep the real action where it matters. Preserve intentional demos, useful comparisons, recovery paths, and accessible alternatives. If the purpose is uncertain, check the brief and dependencies before recommending removal. For reviews or narrower requests, report out-of-scope changes as proposals. See [editing decisions](references/editing.md).

## Decide whether to animate

For UI work, apply [motion judgment](references/art.md) to existing effects and proposed ones before tuning them. Do this even if the request just says “polish”. Compare the task with the effect, with a simpler cue and with immediate feedback. What would someone lose without the movement?

- **Animate or keep** when movement makes a change easier to follow, preserves orientation or responds directly to a gesture. Repair a useful transition that misses its target.
- **Simplify** when one cue does the job. Keep the useful part and cut competing motion, extra travel and delays.
- **Remove or skip** when the task is equally clear without movement. Keep focus, state, feedback and access intact.

Use the [implementation guide](references/motion.md) for the relevant task. For layered effects, inspect active properties, delayed controls and loops with `auditMotion()` from the [transition script](scripts/audit-transition.js) or equivalent observations. Test a new input before the old effect finishes. A previous callback must never overwrite the new state.

Apply the decision within scope. Preserve explicitly requested behavior. Repeat the action at working speed, interrupt it and verify the result with reduced motion. A smooth effect can still waste time. Report significant decisions through their effect on the task.

## Finish in one pass
For a request to apply unsloppy, polish or finish a UI, follow the [completion checklist](references/completion.md) from the start. In the same run, reproduce problems, fix in-scope defects, retest the real deliverable and give a verdict. A first audit is an intermediate step. Do not wait for a second request to fix known defects. For review-only requests, stop after verification and recommendations. Keep the requested scope and delivery target.

## Required interaction pass for UI work
Run this even when the brief only says “apply unsloppy”, “polish this page”, or “review the design”. In a whole-site pass, cover every distinct interactive component family in scope, including overlays reached from the page. A static scan of routes is insufficient. In a targeted change, stay within the affected flow.

1. Find controls that insert, remove, replace, expand, or asynchronously resize content. Inspect conditional rendering and shared consumers. For each, trace the live parent, the next displaced element, the scroll owner, and the action bar. Follow [State changes](references/transitions.md) whenever any of these can move.
2. Open each affected surface, wait for its entrance to end, then operate the controls **inside it**. Test both directions. Include alternate paths such as removing an attachment while still on the same tab, changing delivery mode after opening a product, and clearing an error. Verify the intended state actually changed.
3. For mutable collections, exercise many → one → none → restored, removal and undo, including the last item. Track the list, the next control, the page footer and the scrollable width together. Check where keyboard focus lands when a control vanishes.
4. Keep controls and reading positions stable first. When a size change would abruptly displace them, make the actual reflow continuous in both directions. A decorative fade cannot fix a jumping parent. An immediate update is appropriate when positions stay stable and the new state is clear. With reduced motion, settle immediately and preserve access.
5. Follow the user back to where they started. For cards, galleries, zoom views and detail sheets, automatically run the [return checks](references/transitions.md) without waiting for a complaint. Test closing immediately, after scrolling and after a size change. Exercise each supported dismissal path on narrow touch and desktop layouts. For shared images, compare the moving image with the originating thumbnail through the last frame and after focus returns. For a plain close, verify orientation, scroll and focus without adding a flight. A smooth panel can still miss its target.
6. Before claiming success, inspect intermediate frames on desktop and mobile using [the transition probe](scripts/audit-transition.js) or equivalent measurements. Verify the changing inner region even if the outer shell is fixed. Compare final geometry with the original endpoints. Unintended jumps remain defects. Verify deliberate instant feedback by checking the new state and stable anchors. Fix and retest when implementation is authorized. If runtime checks are unavailable, name the untested interactions instead of marking them passed.

## Before you build
1. Inspect the work, repository, available assets, and constraints. Identify the audience, the decision they face, and what would help them make it. Ask only for missing information that changes the outcome. Omit unsupported details.
2. Try opening with the evidence. A record store might offer a sample beside the sleeve and price. An editing tool might show the cut. Drop the introduction if the result is clearer without it.
3. For new work, follow [visual direction](references/direction.md): write the one-sentence idea, compare three directions and record the chosen values. Keep local fixes local.
4. Choose one distinctive detail rooted in the subject. Swap in a competitor’s name. If nothing feels out of place, find stronger evidence. Never invent customers, metrics, features, or results.

## Choose the relevant guides
- Any interface change — [Semantic components](references/components.md) and [Layout and forms](references/layout.md). Use native elements, preserve focus, review states, and scope styles.
- New products, redesigns, brands, font choice, or a look that feels generic — [Visual direction](references/direction.md).
- Websites, apps, dashboards, navigation, or Figma — [Interfaces](references/interfaces.md) and [Editing](references/editing.md).
- Public pages, portfolios, SEO, AEO, or GEO — [Discovery](references/discovery.md). Make each page directly accessible and support its claims. Preserve access controls and indexing policies for private apps.
- Dynamic lists, filters, resizing, footers, or scrollbars — [Layout stability](references/stability.md). Prevent avoidable movement first. Respect reduced motion.
- Storyboards, product demos, voice, captions, or editing — [Video direction](references/video.md). For timed diagrams, animation assets and GIFs, use [directed video and loops](references/motion.md).
- Imagery, mascots, isometric technical drawings, animation, games, or 3D — [Art and motion](references/art.md). For editors, canvas or spatial views, check [drawing and input](references/motion.md).
- Optional integrations and sources — [Tools](references/tools.md). Use only what the task needs. Check availability before relying on an external service.

## Keep related screens consistent
Compare neighboring screens. Align shared edges, reading order, controls, icons, and actions. Fill unintended gaps with the appropriate field or button. On mobile, give fields the available width and start with at least 16 CSS pixels for editable text. Style native controls without losing their behavior. Check keyboard navigation, paste, errors, long labels, zoom, and the on-screen keyboard. Measure edges as well as reviewing screenshots when a browser is available.

## Edit by subtraction
Read headings, buttons, captions, and narration aloud. Remove lines that merely describe what is already obvious. Question every eyebrow, redundant subtitle, decorative number, repeated arrow, and duplicate call to action. Close the gaps left behind. Preserve the context people need to decide, act safely, and understand the work without sight or sound.

## Review and deliver
Fix lost content, inaccessible controls, broken actions, and unintended disclosure first. Then review alignment, names, state changes, and consistency across screens. Treat abrupt reflow as a functional defect before refining tone and decorative motion. For review-only requests, report reproducible findings by route and component without editing files.

Exercise a real task on mobile and with a keyboard. For video, check the opening, ending, silent playback, and audio alone. Verify that the main action survives without effects. Reopen the actual URL or file the user will use and repeat the affected task. If you only tested a temporary preview, say so and identify any stale or unverified version. Respect restrictions on builds and publication.

## Executive summary
For UI completion and readiness requests, open with a verdict per deliverable and the [evidence table](references/completion.md). Use ✓ only for verified criteria. End reviews and implementation work with a concise report in the user's language. Lead with the main consequence for the user. Put unresolved blockers first. Use only relevant groups and combine related changes.

- **Problems and fixes** — Where did it happen, what triggered it, who was affected, and is it fixed? Separate reproducible errors from usability judgments.
- **Removed** — What disappeared, why it was unnecessary, and where any useful capability remains.
- **Added** — What the user can now do and which need justified the addition.
- **Improved** — Describe the observable difference before and after. Use numbers only when measured.
- **Verified and pending** — Name the paths and conditions tested, limitations, and the next decision if needed.

Keep proposals separate from completed work. In a review, describe recommendations and expected benefits. Never claim an edit or test you did not perform. For one small change, a sentence or two is enough.
