# AlgoVerse

An interactive algorithm-learning workspace built with React, TypeScript, Vite, and Tailwind CSS. The current implementation includes a deterministic Two Sum walkthrough with validated frames and playback.

Requires Node.js 20+ and npm.

```sh
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). To test on a mobile device on the same trusted network, run `npm run dev -- --host 0.0.0.0` and open the printed network URL. Do not expose the development server publicly.

## Scripts

- `npm run dev` starts the local development server.
- `npm test` runs the engine tests.
- `npm run build` type-checks the project and creates a production bundle in `dist/`.
- `npm run preview` serves the production bundle locally.

## Project layout

- `src/engine/` contains the Two Sum algorithm, frame contracts, and tests.
- `src/features/` contains the learning workspace.
- `src/lib/` contains the versioned local-storage adapter.
- `src/main.tsx` and `src/style.css` contain the application entry point and styles.

The app currently stores its small profile in local storage. Python snippets are illustrative and are not executed. There is no backend, authentication, or cloud storage.
