# Agent installation guide

Follow this guide for any clear request to install unsloppy from this repository or a local copy, regardless of language or phrasing. Recognize installation intent from context. Never require an English keyword, an exact prompt, or an explicit mention of this file. Use the language of the request for progress, errors, verification, and onboarding unless the user specifies another language. Preserve URLs, paths, and commands verbatim. A link alone is not consent to modify a machine. Follow the host’s permissions and the user’s requested scope.

1. Read the README and [personal use license](LICENSE). Mention the personal, non-commercial terms. Use the exact source the user supplied. If needed, use the agent’s repository integration or clone into temporary storage with existing access. Never request a pasted credential. Keep the active project directory for onboarding. Do not copy the repository into the user’s project or commit the skill there.
2. Identify the running agent from its host context. Install only for that host. For Codex use the personal ~/.agents/skills directory, respecting an existing CODEX_HOME/skills/unsloppy installation. For Claude Code use ~/.claude/skills. For another compatible agent verify its documented personal skill root. If the host or target is genuinely ambiguous, ask one focused question.
3. Inspect the bundled installer before executing it. With Node.js 18+ available, run one command from the repository root or extracted package. No package installation, build, network request, or elevated permission is needed by this script.

```sh
node install.mjs codex
node install.mjs claude
node install.mjs --skills-dir "/absolute/path/to/your/agent/skills"
```

Choose one command. The custom path must be the agent’s documented personal skills directory. The script appends unsloppy. An identical install is a no-op. On conflict, report the path and preserve user edits. Do not silently overwrite an existing version.

4. Without Node, use ordinary file tools to copy only the paths in [manifest.json](manifest.json), plus the manifest itself, preserving relative paths under the personal skills directory in a single unsloppy folder. Inspect the list first. Reject absolute paths, traversal, links, or unexpected files. Leave unrelated agent configuration untouched. Never install a second copy to bypass a conflict.
5. Verify the destination against the source, including the name in SKILL.md, the reference links, and the onboarding file. Distinguish files present from host discovery. If this environment cannot install personal skills, explain that limitation and offer the manual instructions. Never report success without verification.
6. Immediately read [onboarding](references/onboarding.md) from the installed copy and give the tailored introduction in the same response, even if a restart is needed. Use the original project context. Do not wait for a second invocation.
