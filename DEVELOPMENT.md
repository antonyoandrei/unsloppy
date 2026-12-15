# Local development

## Release policy

Use the latest published stable [GitHub release](https://github.com/antonyoandrei/unsloppy/releases/latest) as the official version. A commit, draft, tag or package manifest alone does not establish a release. Check the release page before quoting a number. When offline, state that the current release is unverified.

Group all edits since the latest release under **Unreleased**. Keep the existing package metadata between releases. Use unsloppy-unreleased.zip and unsloppy-unreleased-source.zip for local previews. Do not assign new numbers to work sessions. Update package metadata, tags and named archives together only when preparing an explicitly authorized release. Verify the published release and its installation before announcing it.

## Tests

The repository contains the skill and its browser tests. Use Node.js 22 or later with Chrome installed. Set CHROME_PATH to use a different Chromium executable.

```sh
npm ci --ignore-scripts
npm test
```

The headless tests cover semantics, loading states, accessible names, layout stability, intentional failures, and the sample at several widths. Test a real phone, on-screen keyboard, zoom, screen reader, and forced colors separately.

Run node tests/package.mjs from the repository root to prepare release/unsloppy. Zip that directory with its name intact. Leave out .git, node_modules, and development files. There is no automatic publishing step. Keep the repository private to avoid allowing public copies through hosting platform features.
