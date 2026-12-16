# Tools and sources

Prefer existing project tools. Check availability, permission, cost, and compatibility before adding dependencies. Linked software is optional and is not bundled. For animation, editing surfaces, 3D, diagrams and loops, [choose a technique by task](motion.md).

1. [affectui](https://github.com/flohoeller/affectui) — Show agent states and obtain approval before external actions.
2. [codex](https://github.com/openai/codex) — Inspect the repository and verify the change.
3. [openai-sora-sample-app](https://github.com/openai/openai-sora-sample-app) — Plan shots and handle failures. Check current availability and test retry, tracking, and playback with mocks before paid generation.
4. [shap-e](https://github.com/openai/shap-e) — Check memory and GPU support. Inspect silhouette, normals, and scale from three angles before GLB conversion.
5. [three.js](https://github.com/mrdoob/three.js) — Match the installed version. Load with GLTFLoader, frame with Box3, resize the camera, and release unused resources.
6. [GSAP](https://github.com/greensock/GSAP) — Coordinate timelines and stop them on exit.
7. [motion](https://github.com/motiondivision/motion) — Use stable keys for exits, avoid competing transforms, and test rapid reversal and focus.
8. [openai-fm](https://github.com/openai/openai-fm) — Keep credentials on the server. Compare readings with one controlled variable. Avoid overlapping playback.
9. [whisper](https://github.com/openai/whisper) — Check the model and FFmpeg locally. Match the recording language and verify names, silence, and SRT timing on a short sample.
10. [openai-apps-sdk-examples](https://github.com/openai/openai-apps-sdk-examples) — Identify the MCP server, tool schema, structuredContent, and UI resource. Validate inputs and test loading, empty, error, and resume states.
11. [remotion](https://github.com/remotion-dev/remotion) — Separate data, scenes, and export. Render reproducibly from frame positions.
12. [glsl-studies](https://github.com/gokayfem/glsl-studies) — Study procedural materials in WebGL2. Adapt the technique to the project and keep a still fallback.

## Capabilities the host may offer
Use these only when the agent already exposes them and the task needs them.

- **Connectors and plugins** — Connect only the capabilities the task requires.
- **Image generation** — Direct framing and change one variable at a time.
- **Sprites and mascots** — Keep silhouettes, pivots, and frames consistent.
- **HTML video** — Compose a still layout first and use a seekable timeline.
- **Games** — Build a short playable loop and test restart.
- **Design files** — Inspect components and variables and compare against the original.
- **Motion direction** — Direct rhythm and gesture continuity.
- **Speech** — Direct narration and review pronunciation.
