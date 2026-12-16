# Testing and release gates

From repository root, with Node 22 and committed package-lock.json:

```sh
npm ci
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Linux CI uses `npx playwright install --with-deps chromium`. Existing browser tests check workspace navigation, stepping and horizontal overflow at 320, 375, 768, 1024 and 1440 pixels. Existing unit tests cover Two Sum, invalid traces and playback bounds. Baseline: 12 + 5 passing locally per maintainer screenshots.

Manual checks: dashboard, all navigation, custom inputs, both approaches, 2D/3D switching without cursor loss, WebGL fallback, playback/speed/reset, memory and code synchronization, revision persistence, keyboard and touch controls. Existing tests do not cover all of these. Check real mobile devices and WebGL separately.

CI must pass before merge; configure required check `Verify application` in GitHub branch protection after first run. Review failures in Actions logs and available diagnostic artifacts. Do not bypass failures by removing tests. Large Three.js chunk warning is tracked, not suppressed. Tag releases only after review.
