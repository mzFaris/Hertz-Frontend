# Hertz

Hertz is a personal online music streaming service. This repository contains its
frontend: a SolidJS single-page app for listening to music.

## Tech stack

- [SolidJS 2](https://solidjs.com)
- [Vite 8](https://vite.dev)
- TypeScript
- [Catppuccin](https://catppuccin.com/palette) color tokens: Latte (light) and
  Mocha (dark), with a persisted theme toggle that follows the OS preference
  until you choose one
- [devenv.sh](https://devenv.sh) for Node.js 24 and npm

## Requirements

Nix and the `devenv` CLI are required. Install devenv once with:

```bash
nix profile install nixpkgs#devenv
```

## Getting started

```bash
# install dependencies
devenv shell -- npm install

# start the development server
devenv shell -- npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Or enter the shell once and run commands there:

```bash
devenv shell
npm install
npm run dev
```

## Scripts

| Command           | Description                                                  |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Start Vite with HMR. Does not typecheck.                     |
| `npm run build`   | Run `tsc -b && vite build` and emit the bundle to `dist/`.   |
| `npm run preview` | Serve the built `dist/` bundle locally.                      |

The production build also typechecks the project. There are currently no lint,
test, or format scripts.

## Project structure

```text
src/
  index.tsx       Application entry point
  App.tsx         Root component
  components/     Reusable UI components
  player/         Playback state and audio handling
  theme/          Light/dark theme state and persistence
  index.css       Global styles and color tokens
devenv.nix        Node.js and npm
devenv.yaml/.lock Pinned devenv inputs
```

## Notes

- Use npm; the lockfile is `package-lock.json`.
- Playback state should live outside page components so audio can continue
  across navigation.
- Solid 2 specifics: `render` comes from `@solidjs/web`, `jsxImportSource` is
  `@solidjs/web`, and the Vite plugin is `@solidjs/vite-plugin`.

## Audio licensing

Catalog audio must be royalty-free, Creative Commons, or public domain.
Attribution and source links should be surfaced in the app or in the track
metadata.

## Deployment

This project builds to static files with Vite. See the
[Vite static deployment guide](https://vite.dev/guide/static-deploy.html).
