# AlgoVerse Phase 3
DSA-only local placement preparation workspace. Node 22 recommended.

```
npm install
npm run dev
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```
Open the Vite URL. For phone testing on a trusted LAN use `npm run dev -- --host 0.0.0.0`.

## Architecture
- `src/engine/twoSum.ts`: versioned strict Zod event contract, deterministic generator, canonical semantic validation and replay reducer. Validation compares the parsed trace with the registered algorithm's canonical events; this is intentionally specific to Two Sum. Snapshots are derived, not authoritative.
- `src/engine/playback.ts`: independent playback hook; seek, reset, speed, play/pause.
- `src/features/Scene3D.tsx`: lazy R3F scene with orbit controls, array blocks and map tier. 2D is default; WebGL2 probe and error boundary provide fallback. Drei text may require network access to fetch font assets.
- `src/features/Complexity.tsx`: exact selected-operation counts, memory entry counts and growth chart. Not CPU timings or byte estimates.
- `src/features/Workspace.tsx`: synchronized views, prediction prompt, custom inputs and instant approach switching (resets timeline).
- Existing local revision/profile storage retained. No backend or AI execution.

Only Two Sum is implemented. Other patterns remain planned. Events trace meaningful algorithm operations, not every Python interpreter instruction. 3D changes are discrete step updates, not tweened transitions. Input length capped at 30. No-match inputs are supported. Hash complexity assumes expected constant-time operations.

Tests supplied but dependency installation in the authoring environment was blocked by missing npm cache packages; build, Vitest, WebGL and browser tests are not verified. Run commands above before relying on this release.
