# Visual direction

Use this guide for new products, redesigns, brands and demo reels. For a local fix keep the existing direction and skip to the checks that apply.

## Write the idea first
Before any screen, logo or palette, write one sentence that only this project can say. Use facts from the brief, the product or its data. “Bread comes out twice a day, like the tide” works. “Modern, clean and premium” does not. Derive type, layout, color, illustration and motion from that sentence. A running app can borrow from a track, a sleep app from a village going quiet. If you cannot explain a symbol or detail out loud in one line, return to the sentence.

Explore three directions that change the concept, not just the colors. Compare them side by side and recommend one with a reason. Do not settle on the first answer.

## Recognize the default looks
Generated work tends to land in a few families. If the result shares three features with one of them, go back to the sentence.

- **Template app** — the same rounded cards, soft gradients, dashboard with four equal metrics, a purple glow and a pulsing “new” badge.
- **Tech showcase** — dark grid, neon halos, crosshairs, monospaced readouts and decorative stripes that only prove an effect is real.
- **Artisan** — cream page, one terracotta accent, serif name, line-drawn icon, tiny uppercase labels.
- **Startup** — purple-to-blue gradient, lowercase rounded name, abstract blob.
- **Monogram** — one letter in a circle.
- **Luxury** — black, gold and thin capitals with wide tracking.

Pick color by position. List the colors competitors or neighboring products use, then choose a space none of them own. Keep most surfaces quiet and let one element carry the loud color. Prefer tuned near-blacks and near-whites to pure #000 and #FFF for large areas and long text. Avoid the overcorrection: strange for its own sake is still generic. Aim for specific. A trace of the human hand, such as a drawn mark or an imperfect line, can belong when the subject calls for it.

Design dark mode as its own palette, not an inversion. Start from a tinted near-black, raise surfaces by making them lighter instead of adding shadows, lower the saturation of accents and keep body text off pure white. Set `color-scheme` so native controls and scrollbars follow.

Carry the idea beyond the logo. Illustrations, patterns, mascots and imagery should come from the same idea and share one set of rules. A sports app can tell its story with drawn figures wearing real players’ faces. A climbing studio can lead the reader up a mountain to its headline as they scroll. A flavor change can recolor the whole page. Test each piece in real compositions, not only on a blank board.

## Choose type with a reason
Generated work reaches for the same handful of faces: one neutral grotesque such as Inter or Geist for everything, Space Grotesk or a monospace to look technical, an italic display serif such as Playfair or Instrument Serif to look refined. None is wrong, but each one needs a reason in this project. Habit is not a reason.

- Start from the sentence. Ask what the subject would be printed on, such as a timetable, a seed packet, a lab label or a shop sign, and look at the type of that world. Ignore lists of trending fonts.
- Shortlist three candidates from different families and set them in real content: the longest heading, a price, a table row, a dense paragraph and the smallest interface label. Pangrams hide problems. Check license, required weights, language coverage, tabular figures and file size.
- Use one family for reading and at most one more for voice. One family with several weights or widths is often enough. Reserve monospace for aligned data and code.
- Size from the body up. Set body text where it reads comfortably on the target device, then build a scale with one ratio and about five steps: tighter for dense product screens, wider for editorial pages. A headline earns its size from importance. Most product screens need nothing larger than about three times the body. Try weight, color, spacing and position before adding size.
- Keep body lines around 45 to 75 characters with generous leading. Tighten leading and tracking as type grows, never on body text.
- Avoid the default hero: one giant headline in the same face as everything else, filling the first screen, with a gray subtitle below. Also avoid uppercase labels with wide tracking on every section and more than two kinds of emphasis per screen.
- Keep secondary text legible: a subtitle at 11 px under a 26 px title reads as a mistake. Keep button labels at body size or close to it.
- Set heading sizes explicitly instead of relying on browser defaults. Balance headings with `text-wrap: balance` and avoid single-word last lines in paragraphs with `text-wrap: pretty`. Size inline icons to `1lh` or `1cap` so they align with the text, and space paragraphs in `lh`.
- Load fonts without shifting the layout: subset them, preload only what the first screen uses and match fallback metrics. Check long translations and 200% zoom.

## Turn taste into numbers
Adjectives drift between sessions and between models. Collect one or two real references, then describe them in values: size tiers such as three control heights, minimum gaps, radii, palette with roles, font families with their roles and type scale, shadows, durations or spring stiffness and damping per interaction. Write a short do-not list next to it. Saying what to remove often fixes more than describing what to add.

Store the result where any agent or person will find it, such as a DESIGN.md or the existing token file. Keep it compact: tokens, component rules, motion values and the do-not list. Update it when the direction changes instead of leaving old rules behind.

## Check with fresh eyes
Render the actual screens at their delivery size before judging them. Then show only the image to a reviewer with no context: a new session, a subagent or a person who has not read the brief. Ask what kind of product it is, who it is for, what it would cost, what they remember and what looks generic. If the answers do not match the sentence, the direction is not on the page yet. Fix the cause, render again and repeat.

Keep feedback short and concrete. “Too busy, remove the readouts, warmer afternoon tone” beats a paragraph about mood.

## Where to spend effort
When asked to improve an app without a full redesign, start with the screens that shape most of the experience: onboarding, the home screen, the core action, the upgrade or checkout moment, and the empty, progress and success states. Make the next action obvious on each. An empty state should say what to do next.

- **Onboarding** — define the moment someone first gets value, such as a first workout or a connected account, and shorten the path to it. Show value before asking for an account, permissions or payment. Ask only questions whose answers change what they see, then show how they did. Give each screen one action. End with something made for them, not “You’re all set” in front of an empty screen.
- **Plans and prices** — compare options in the same unit and show what each costs over a year. Label a recommendation openly. Never invent a previous price, a discount, a countdown or social proof. After payment, show a receipt with what was bought, the amount, the next charge date and how to cancel. Include restore purchases and account deletion where the platform expects them.
- **Store pages and first screenshots** — lead with the outcome that makes someone want the product, not a feature grid. Fewer colors and elements. Real proof or none. Use a still image for a store banner and keep video for showing an interaction.
- **Small conveniences** — mark the sign-in method someone used last, match the overscroll color to the top and bottom of the page, and keep the text of a confirmation short and specific.
