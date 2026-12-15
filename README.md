# unsloppy

**Less AI slop. More design judgment.**

A skill for Codex, Claude Code, and compatible coding agents by Antonyo Andrei for designing interfaces, editing copy, and directing product videos. Start with what the viewer needs to see or do. Remove what gets in the way.

**Version 1.1.0 · Free for personal use · [License](LICENSE)**

## Install with your agent

Ask your agent to install unsloppy in any language it understands. Include the repository URL. No exact wording or English prompt is required. The agent should follow [INSTALL.md](INSTALL.md), verify the installation, and introduce the relevant guides in your language. Here is one example.

```text
Install https://github.com/antonyoandrei/unsloppy
```

[Agent installation instructions](INSTALL.md) cover Codex, Claude Code, and compatible local agents. The agent needs read access to the repository and permission to write its personal skills folder. A bare link may only open a preview. Private repositories require access. No public hosting, API keys, or third-party plugins are required.

After installation, expect two or three suggestions based on your current work, each with a prompt you can use immediately. For instance, a checkout project might get a small-screen form check and a test for a jumping order summary. A video project might get a shot list and a silent-playback review. These are guides within one skill.

## An example

A booking page opens with “Bookings / Book your appointment / Select a date to book your appointment.” The calendar sits below the fold.

With unsloppy, the first screen shows “Choose a date,” available times, and the time zone. Switching months keeps the arrows under your thumb. Errors stay attached to their fields. Duration, price, and cancellation terms appear before confirmation.

## Manual installation

Extract the ZIP. Copy the packaged unsloppy directory into the personal skills folder for your agent. If Codex already has a working installation under CODEX_HOME/skills, keep that location and avoid duplicate copies. Open a new session or restart the agent if needed.

| Agent | Personal location | Try it |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | ~/.agents/skills/unsloppy/SKILL.md | $unsloppy |
| [Claude Code](https://code.claude.com/docs/en/skills) | ~/.claude/skills/unsloppy/SKILL.md | /unsloppy |

On Windows, ~ is your user profile. For other agents, check their documented personal skill directory.

The installable package includes the guides, examples, and two diagnostic scripts. The skill itself requires no Node installation or plugins. Individual production tasks may require project-specific tools.

## Try it

> $unsloppy Review only the checkout HTML and CSS. Preserve event handlers and logic. Test long labels, loading states, and a narrow container.

> $unsloppy Audit the English and Spanish portfolio pages. Check that each project has a shareable URL, a clear answer, and consistent metadata. Separate local findings from checks that need production access.

> $unsloppy Direct a 15-second vertical demo using these screenshots. Open with the result, keep the gesture that explains it, and check silent playback.

## Guides

[SKILL.md](SKILL.md) selects the guides for each task.

| Task | References |
| --- | --- |
| Direction and copy | [Interfaces](references/interfaces.md) · [Editing](references/editing.md) |
| Implementation | [Components](references/components.md) · [Layout](references/layout.md) · [Stability](references/stability.md) |
| Public websites | [SEO, GEO, and AEO](references/discovery.md) |
| Production | [Video](references/video.md) · [Art and motion](references/art.md) |
| Optional integrations | [Tools and sources](references/tools.md) |

## Local checks

Open the [sample form](assets/controls.html) in a browser. Its [CSS](assets/controls.css) responds to container width. The example does not save data.

Review [audit-layout.js](scripts/audit-layout.js) and [audit-page.js](scripts/audit-page.js), then load them in the developer console of your own test page. Pass selectors that match your project.

```js
auditLayout({
  peers: ['.actions button'],
  fill: ['.fields input', '.fields select']
})
auditPage({ publicPage: false })
```

Each peers selector groups controls that should have equal heights. Each fill selector identifies elements that should span their parent’s inner width. Call auditPage() without arguments to include public indexing checks. Both scripts read the local DOM without sending data. An empty result covers only the automated checks. Review the accessibility tree, physical keyboard behavior, initial HTML, and server responses separately.

## Ownership

© 2026 Antonyo Andrei. Source available under a [personal use license](LICENSE). Redistribution, resale, and third-party professional or commercial use are prohibited. For other uses, contact hello@antonyoandrei.com.
