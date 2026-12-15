# Local development

The repository contains the skill and its browser tests. Use Node.js 22 or later with Chrome installed. Set CHROME_PATH to use a different Chromium executable.

```sh
npm ci --ignore-scripts
npm test
```

The headless tests cover semantics, loading states, accessible names, layout stability, intentional failures, and the sample at several widths. Test a real phone, on-screen keyboard, zoom, screen reader, and forced colors separately.

Run node tests/package.mjs from the repository root to prepare release/unsloppy. Zip that directory with its name intact. Leave out .git, node_modules, and development files. There is no automatic publishing step. Keep the repository private to avoid allowing public copies through hosting platform features.
