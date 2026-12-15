---
name: unsloppy
description: Design, implement, and review websites, apps, semantic HTML and CSS components, portfolios, SEO, GEO, AEO, product demos, and video. Use for generic AI layouts, repetitive copy, responsive forms, layout shifts, dialog resizing, conditional fields, option changes, visual direction, motion, audio, 3D, and interactive experiences.
---
# unsloppy

Make the first screen or shot show something specific to this project. Use the language of the brief for the work you deliver.

## First use and onboarding
When asked to install, set up, or explain the skill for a project, follow [the onboarding guide](references/onboarding.md) after checking installation status. Explain the most relevant modules in the user’s language. Skip the introduction on ordinary tasks. If a concrete task accompanies the setup request, do the task and keep the introduction brief.

## Scope first
Preserve what already works. For structure and CSS requests, leave data, handlers, business logic, routes, and public APIs intact. Prefer native features over new dependencies. Explain any limitation that would require behavior changes. Use the references to guide an original implementation that fits the project.

## Required interaction pass for UI work
Run this even when the brief only says “apply unsloppy”, “polish this page”, or “review the design”. In a whole-site pass, cover every distinct interactive component family in scope, including overlays reached from the page. A static scan of routes is insufficient. In a targeted change, stay within the affected flow.

1. Find controls that insert, remove, replace, expand, or asynchronously resize content. Inspect conditional rendering and shared consumers. For each, trace the live parent, the next displaced element, the scroll owner, and the action bar. Follow [State changes](references/transitions.md) whenever any of these can move.
2. Open each affected surface, wait for its entrance to end, then operate the controls **inside it**. Test both directions. Include alternate paths such as removing an attachment while still on the same tab, changing delivery mode after opening a product, and clearing an error. Verify the intended state actually changed.
3. Keep stable geometry where appropriate. Where size must change, animate the affected layout in both directions. A fade, color change, animated icon, or modal entrance cannot satisfy this requirement. With reduced motion, settle immediately and preserve access.
4. Before claiming success, inspect intermediate frames on desktop and mobile using [the transition probe](scripts/audit-transition.js) or equivalent measurements. Verify the changing inner region even if the outer shell is fixed. Compare final geometry with the original endpoints. A jump is an unresolved defect. Fix and retest when implementation is authorized. If runtime checks are unavailable, name the untested interactions instead of marking them passed.

## Before you build
1. Inspect the work, repository, available assets, and constraints. Identify the audience, the decision they face, and what would help them make it. Ask only for missing information that changes the outcome. Omit unsupported details.
2. Try opening with the evidence. A record store might offer a sample beside the sleeve and price. An editing tool might show the cut. Drop the introduction if the result is clearer without it.
3. For new work, consider two different first actions or points of view. Pick the stronger one and build it. Keep local fixes local.
4. Choose one distinctive detail rooted in the subject. Swap in a competitor’s name. If nothing feels out of place, find stronger evidence. Never invent customers, metrics, features, or results.

## Choose the relevant guides
- Any interface change — [Semantic components](references/components.md) and [Layout and forms](references/layout.md). Use native elements, preserve focus, review states, and scope styles.
- Websites, apps, dashboards, navigation, or Figma — [Interfaces](references/interfaces.md) and [Editing](references/editing.md).
- Public pages, portfolios, SEO, AEO, or GEO — [Discovery](references/discovery.md). Make each page directly accessible and support its claims. Preserve access controls and indexing policies for private apps.
- Dynamic lists, filters, resizing, footers, or scrollbars — [Layout stability](references/stability.md). Prevent avoidable movement first. Respect reduced motion.
- Storyboards, product demos, voice, captions, or editing — [Video direction](references/video.md).
- Imagery, mascots, animation, games, or 3D — [Art and motion](references/art.md).
- Optional integrations and sources — [Tools](references/tools.md). Use only what the task needs. Check availability before relying on an external service.

## Keep related screens consistent
Compare neighboring screens. Align shared edges, reading order, controls, icons, and actions. Fill unintended gaps with the appropriate field or button. On mobile, give fields the available width and start with at least 16 CSS pixels for editable text. Style native controls without losing their behavior. Check keyboard navigation, paste, errors, long labels, zoom, and the on-screen keyboard. Measure edges as well as reviewing screenshots when a browser is available.

## Edit by subtraction
Read headings, buttons, captions, and narration aloud. Remove lines that merely describe what is already obvious. Question every eyebrow, redundant subtitle, decorative number, repeated arrow, and duplicate call to action. Close the gaps left behind. Preserve the context people need to decide, act safely, and understand the work without sight or sound.

## Review and deliver
Fix lost content, inaccessible controls, broken actions, and unintended disclosure first. Then review alignment, names, state changes, and consistency across screens. Treat abrupt reflow as a functional defect before refining tone and decorative motion. For review-only requests, report reproducible findings by route and component without editing files.

Exercise a real task on mobile and with a keyboard. For video, check the opening, ending, silent playback, and audio alone. Verify that the main action survives without effects. Report what you tested and what remains uncertain. Distinguish mockups from measurements and simulations from working features.
