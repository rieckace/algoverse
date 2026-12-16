# Engineering decisions

- ADR-001: One repository and one evolving app; feature branches, reviewed merges, release tags.
- ADR-002: Deterministic validated events, never arbitrary generated browser code.
- ADR-003: 2D default; lazy optional 3D sharing the same execution state.
- ADR-004: Count defined logical operations and memory entries, not CPU time or runtime bytes.
- ADR-005: LocalStorage remains until a deliberate migration; no backend in Phase 4.1.
- ADR-006: Node 22 and npm ci in CI, committed lockfile, read-only workflow permissions. Ubuntu Chromium is the initial CI environment; Windows and actual mobile verification remain manual.
- ADR-007: Phase 4.1 is additive only. Existing README and application files remain untouched pending live source review.
