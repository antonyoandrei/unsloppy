# Interface direction

## Before the first sketch
Apply these checks proactively. Honor explicit design decisions. For a new look, start from the [visual direction](direction.md). Check the [purpose of existing controls](editing.md) before refining their appearance. Identify what the visitor wants to do, what they need to see, and what real material you have.

Try the page without a promotional hero. Start a portfolio with identifiable work, a booking flow with availability, and a returning user’s workspace with the last relevant state. Keep a hero if it is the clearest demonstration, orientation, or action. Retain a meaningful heading even when visually understated.

For new projects, compare two paths that change what the visitor can do first. Swapping colors, type, or alignment alone does not count. Keep continuity across existing pages without repeating entire compositions.

Give each section a question that remains unanswered. Remove it or merge it into the decision it supports if it adds nothing. Do not preallocate services, process, statistics, testimonials, FAQs, or closing pitches before there is evidence for them.

Choose a distinctive detail from the product, voice, framing, or interaction. Try substituting a competitor’s logo. If everything still fits, return to specific evidence. A quiet composition can stand on its own.

## Default editing pass
- Start with the minimum orientation. Avoid stacking an eyebrow, headline, subtitle, paragraph, and button. Add a layer only if removing it loses meaning. Avoid repeating a navigation label across the entire page.
- Delete paraphrased subtitles, announcements of visible content, unsupported adjectives, and commentary on the design. Replace “Explore our selection” or “Discover how” with the actual content or a precise action. Never expose the brief in the interface.
- Write plain, direct sentences. Cut the habits of generated text: “it’s not X, it’s Y” reversals, aphorisms, triplets of adjectives, rhetorical questions and dramatic dashes. Describe the product as it is now. Leave earlier versions, removed features and “new and improved” notes to the changelog.
- Question decorative arrows, numbering, dividers, icons, chips, and uppercase labels. Use tables for comparable attributes, lists for browsing titles, and cards when each object needs its own visual unit or actions.
- Watch for habitual three-card groups, bento layouts, alternating text and images, oversized type, colored italic serif accents, purple glows, technical grids, and four equally weighted metrics. Change the hierarchy when the structure has no purpose. Avoid replacing one template with an editorial cliché.
- Links must remain recognizable. Preserve focus, meaningful action labels, sorting direction, disclosure indicators, field labels, recovery instructions, prices, units, privacy details, and necessary warnings. Never hide essential information behind hover.

## Review
Read headings in sequence, then all visible copy. Keep the more precise of two statements doing the same job. Remove unnecessary elements from the DOM and close gaps. Repeat context when it prevents mistakes in long flows.

Check the first viewport and the full page on mobile and desktop. Look for actual content above the fold, repeated silhouettes, and meaning lost without animation. Fix the result when implementation is in scope. Distinguish visual checks from code review. See [editing examples](editing.md) for borderline cases.

## Navigation by task
Prefer ordinary navigation when it works. Keep frequent destinations visible where space permits. Pick at most one expressive pattern when it improves navigation.

- Morphing menu — grow the trigger into a panel from its original corner for a few destinations with previews.
- Bouncy bar — widen a compact bar with one gentle rebound for a playful brand.
- Layered drawer — reveal related groups from above in distinct layers.
- Side push — shift the canvas horizontally to retain context in a large catalog.
- Bottom bar — open upward within thumb reach and account for safe areas.
- Serif drawer — use a typographic column for an editorial index when it suits the brand.
- Diagonal slide — reveal a portfolio image with a diagonal mask while keeping text upright.
- Expanding pill — unfold a short selector from its control without displacing neighbors.
- Page drop — lower the canvas to reveal a visual index behind it. Keep part of the current page visible and preserve scroll. Stack destinations in a scrollable list on mobile.
- Push-down drawer — expand a multi-column directory in flow when the content below must remain readable.

## Layout stability
See [state changes](transitions.md) for conditional controls, secondary actions, and frame checks inside open surfaces.
Trace changes through the parent, siblings, footer, and scrolling element before updating filters, results, errors, or tabs. Reserve predictable space with intrinsic ratios, stable columns, minimum block sizes, and tabular digits. Preserve existing results while fetching. For a few compact states, share a grid cell and make hidden states inert and invisible. Avoid rigid heights and oversized gaps.

Keep the footer in flow at the bottom of short pages and after longer content. Reserve room for predictable filtering. In bounded application panels, use an accessible scrolling results region. If the document must grow, let the parent move the footer. Never animate it separately.

Stabilize the actual scroll container. Reserve its gutter, avoid repeated overflow switches, and preserve the reader’s anchor when rows above change. Follow the [sizing recipe](stability.md) for changing intrinsic dimensions. Avoid scaling text, arbitrary height caps, and transitions on every property. Reverse smoothly from the current visible value. Use the same path and duration in both directions. Use existing timings for motion that earns its place. Honor literal ease-in when requested. Resolve immediately with reduced motion.

Test empty, one, many, and empty again. Try delays, errors, rapid reversal, zoom, resizing, and changes near the document end. Inspect frames for lateral jumps, clipping, scrollbar flicker, or overlap. Compare short-page footer positions. Check focus and scroll with motion reduced.

## Motion and interaction
Apply [motion judgment](art.md) before choosing an effect. Use CSS for simple states. Reserve scripted timelines for coordinated events. Never hide the page until the visitor scrolls.

Use nav, real links, and a disclosure button with aria-expanded and aria-controls. Synchronize visual and tab states. Support Escape and restore focus on keyboard dismissal. Trap focus and disable the background only for modal interactions. Check opening, reversing, choosing, closing, and navigating back. Test keyboard, touch, zoom, contrast, narrow screens, and desktop.

## Product interfaces
Design around the next decision. Write errors that say what happened, why, what was kept and how to continue, with a way out. Never blame the person or show internal jargon. For long-running AI tasks show the actual operation, how to cancel, and where the result will appear. Distinguish draft, approval, submission, and confirmation. Preserve input after errors and prevent duplicate submissions. Never fake progress.

In Figma, inspect frames, components, variables, and states. Reuse production tokens and compare at equal dimensions. For Apps SDK widgets define the data contract and empty, partial, error, and success states before drawing. Keep secrets and validation on the server.
