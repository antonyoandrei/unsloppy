# unsloppy

**Less AI slop. More design judgment.**

A skill by Antonyo Andrei for Codex, Claude Code, and compatible agents. Use it to cut redundant copy, build accessible interfaces that stay put as content changes, and direct product videos around real actions.

## Install

Send this to your coding agent in any language it understands.

```text
Install https://github.com/antonyoandrei/unsloppy
```

Your agent follows [the installation guide](INSTALL.md), verifies the files, and suggests two or three ways to use unsloppy in your current project.

[Latest published release](https://github.com/antonyoandrei/unsloppy/releases/latest) · [Free for personal use](LICENSE)

## Try it

> Review the interactions in this catalog. Make it easy to compare several products in a row.

Unsloppy [weighs each animation](references/art.md) against the task. It can repair a photo that returns to the wrong card, simplify a busy transition or remove a delay that plays after every search.

> Finish both demos in one pass. Check what happens when I delete the last item, undo the deletion or clear a search. Give each demo a verdict.

The [completion checklist](references/completion.md) covers design, core tasks, responsive layout, motion, accessibility and delivery. A check mark means that the agent verified that criterion on the stated target.

Unsloppy reports which problems it found, what it removed, added or improved for users, and what still needs testing. It separates recommendations from completed changes.

> Simplify the checkout. Remove controls that serve no purpose, keep useful ways to recover from errors, and tell me what changed for shoppers.

> Review the booking page. Put available dates in the first screen, keep the arrows under my thumb when I switch months, and make sure I can see the full price before confirming.

> Turn these screenshots into a 15-second vertical demo. Open with the result and make the edit clear with the sound off.

### How long a full pass takes

Measured on a static site with 8 page templates and 51 pages, finished in one pass from the same starting copy. Each run found and fixed the keyboard focus, layout shifts, clipped hover effects, page navigation, the header balance and one visual improvement.

| Agent | Time | Notes |
| --- | --- | --- |
| Claude Sonnet with the site runner and its patch | about 5 to 6 minutes | Recommended for finishing a site. The runner gives exact fixes, so a faster model does not lose precision. |
| Claude Opus with the site runner and its patch | about 9 to 13 minutes | Similar result. Useful when the pass also needs a redesign or larger judgment calls. |
| Any agent without the site runner | 20 to 30 minutes | It writes its own test scripts and misses more defects. |

Times depend on the size of the site, the machine and how many defects there are. Ask for a faster model for a finishing pass when your agent lets you choose one.

<details>
<summary>Manual installation</summary>

Extract the ZIP. Copy the packaged unsloppy directory into the personal skills folder for your agent. If Codex already has a working installation under CODEX_HOME/skills, keep that location and avoid duplicate copies. Open a new session or restart the agent if needed.

| Agent | Personal location | Try it |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | ~/.agents/skills/unsloppy/SKILL.md | $unsloppy |
| [Claude Code](https://code.claude.com/docs/en/skills) | ~/.claude/skills/unsloppy/SKILL.md | /unsloppy |

On Windows, ~ is your user profile. For other agents, check their documented personal skill directory.

The installable package includes the guides, examples, and three diagnostic scripts. The skill itself requires no Node installation or plugins. Individual production tasks may require project-specific tools.

</details>

<details>
<summary>Explore the guides</summary>

[SKILL.md](SKILL.md) selects the guides for each task.

| Task | References |
| --- | --- |
| Direction and copy | [Visual direction](references/direction.md) · [House taste](references/taste.md) · [Interfaces](references/interfaces.md) · [Editing](references/editing.md) |
| Implementation | [Components](references/components.md) · [Layout](references/layout.md) · [Stability](references/stability.md) · [State changes](references/transitions.md) |
| Public websites | [SEO, GEO, and AEO](references/discovery.md) |
| Motion and production | [Art direction](references/art.md) · [Interactive motion, drawing and loops](references/motion.md) · [Video](references/video.md) |
| Optional integrations | [Tools and sources](references/tools.md) |

</details>

<details>
<summary>Run local interface checks</summary>

Open the [sample form](assets/controls.html) in a browser. Its [CSS](assets/controls.css) responds to container width. The example does not save data.

Review [audit-layout.js](scripts/audit-layout.js) and [audit-page.js](scripts/audit-page.js), then load them in the developer console of your own test page. Pass selectors that match your project.

```js
auditLayout({
  peers: ['.actions button'],
  fill: ['.fields input', '.fields select']
})
auditPage({ publicPage: false })
```

Use `aligned` to compare two visible elements that should share the same left and right edges, even across different parents. For example, `auditLayout({ aligned: [[".fields", ".actions"]] })` checks the field group against its action row.

Each peers selector groups controls that should have equal heights. Each fill selector identifies elements that should span their parent’s inner width. Call auditPage() without arguments to include public indexing checks. For a change inside a dialog, use [audit-transition.js](scripts/audit-transition.js) and the [frame sampling guide](references/transitions.md) to compare the live region, its neighbors, and the scroll area in both directions. For a photo that opens into a detail view, [check the return](references/transitions.md) with auditReturn(). It measures how closely the moving image meets its thumbnail and catches a snap after the dialog disappears.

To check a whole site that you can serve locally, run `node scripts/check-site.mjs http://localhost:3000/` with playwright-core and Chrome installed. It reports per page and size, and writes `unsloppy-check/report.json`, screenshots and, for findings with one mechanical fix, `patch.css` to append to your stylesheet after review.

To find hover and focus effects that a container cuts off, call `hoverTargets()` from the layout script, hover or focus each element for real, then call `auditClip(element)`. A lifted chip inside a scrolling filter row is the typical case.

While an effect is running, use `auditMotion()` from the same script to find competing properties, delayed reveals, continuous loops and travel under reduced motion. The [motion guide](references/motion.md) explains how to check each finding before changing anything.

The diagnostic scripts read the local DOM without sending data. An empty result covers only the automated checks. Review the accessibility tree, physical keyboard behavior, initial HTML, and server responses separately.

</details>

---

© 2026 Antonyo Andrei. Source available under a [personal use license](LICENSE). Redistribution, resale, and third-party professional or commercial use are prohibited. For other uses, contact hello@antonyoandrei.com.
