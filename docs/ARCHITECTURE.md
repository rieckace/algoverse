# Architecture

Reference: Phase 3 delivered archive, with repository baseline `4f6e86e` reported by the maintainer. Live source retrieval was unavailable; reconcile this document against the checkout before merge.

| Module | Responsibility |
|---|---|
| src/main.tsx | Navigation, dashboard, problem/pattern library, revision, settings |
| src/engine/twoSum.ts | Zod contracts, deterministic Two Sum events, canonical validation and replay |
| src/engine/playback.ts | Playback hook and cursor control |
| src/features/Workspace.tsx | Custom input, approach selection, synchronized inspectors and prediction |
| src/features/Scene3D.tsx | Lazy React Three Fiber scene and orbit controls |
| src/features/Complexity.tsx | Selected operation counts and logical memory growth |
| src/lib/storage.ts | LocalStorage profile and revision, key algoverse-v1 |

Flow: input -> registered algorithm -> validated event trace -> replay state -> 2D/3D and inspectors. Both views consume the same state. 2D default and fallback. No backend or arbitrary code execution.

Future registry should separate problem metadata, input schema, generator, validator, reducer, complexity model and renderer capabilities. Preserve existing storage key or provide explicit migration. Keep algorithm logic independent of rendering. Current validation is Two Sum-specific; do not generalize it by accepting unchecked events.
