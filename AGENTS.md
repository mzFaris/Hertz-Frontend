# AGENTS.md

## Repo state

- `frontend/` is a SolidJS 2 + Vite 8 + TypeScript SPA and is its own Git repo (run `git` from here).
- Entrypoint is `src/index.tsx` → `src/App.tsx`. `src/` is still the create-vite demo; no router, player, or backend integration exists yet.
- Backend, database, and storage are not chosen. Confirm stack choices with the user before scaffolding them.
- Scope and phase order live in `../music_streaming_service_wbs.md` (outside this Git repo).

## Commands (devenv)

Node/npm are provided by devenv.sh and are not on the host `PATH`; prefix JS
tooling with `devenv shell --` (or enter `devenv shell` once):

- Install deps: `devenv shell -- npm install`
- Dev server: `devenv shell -- npm run dev`
- Typecheck + production build: `devenv shell -- npm run build` (`tsc -b && vite build`)
- `npm run dev` skips typechecking. Run `npm run build` before claiming a change is done.
- There are no lint, test, or format scripts yet. If you add one, document the run-one-test command here.
- Use npm: the lockfile is `package-lock.json`. Don't introduce a second lockfile.

## TypeScript / Solid 2 gotchas

- This is Solid 2, not Solid 1: `render` comes from `@solidjs/web` (not `solid-js/web`), `jsxImportSource` is `@solidjs/web`, and the Vite plugin is `@solidjs/vite-plugin` (not `vite-plugin-solid`). Reactivity (`createSignal`, `createMemo`, …) still comes from `solid-js`.
- `tsconfig.app.json` enables `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, and `erasableSyntaxOnly`. Unused imports, non-`import type` type imports, enums, and parameter properties will fail `npm run build`.

## WBS constraints

- Build in phase order: (1) audio player UX and global playback state, (2) backend API/library/auth, (3) storage/streaming/deploy. Don't start uploads/deploy before playback works.
- Playback state must live outside page components/routes so audio survives navigation.
- Seed a one-click demo account plus initial tracks/artists/albums.
- Catalog audio must be royalty-free, CC, or public domain, with attribution/copyright/takedown notes in the app.
