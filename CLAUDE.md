# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Event site for the UNICODE 27 indie game developer conference (hosted by UNIDEV), built with React 19 + Vite 6, plain JS/JSX and plain CSS (no router, no CSS framework, no TypeScript). Production is the custom domain `https://unicode.unidev.kr/`. UI copy, comments and README are in Korean; keep new user-facing text in Korean.

## Commands

```sh
npm ci
npm run dev            # vite --host
npm run build          # outputs dist/ (generated; never edit by hand)
npm run preview        # http://127.0.0.1:4173
npm run format         # prettier --write on src, index.html, vite.config.js, package.json, README.md
npm run format:check
```

There are no tests or linter; `npm run build` plus `npm run format:check` is the verification. To check a sub-path deployment locally: `npm run build -- --base=/unicode27/` then `npm run preview` and open `/unicode27/`.

## Architecture

- **Multi-page app with client-side navigation.** `vite.config.js` builds three HTML entries (`index.html`, `program/index.html`, `guide/index.html`), all loading the same `src/main.jsx` → `App.jsx`. Each HTML file carries its own `<title>`/meta description, so page titles and SEO text are edited there, not in React. The sub-folder HTML files must be deployed so direct access/refresh works.
- **Routing lives in `App.jsx`.** A `pages` map (`about`, `program`, `guide`) is selected via `pageFromPath(window.location.pathname)`. A single click handler on `.app-shell` intercepts same-origin `<a>` clicks without hash/query, calls `history.pushState`, and swaps the page; `popstate` handles back/forward. To add a page: add an HTML entry in `vite.config.js`, a key in `pages`, and a nav item in `src/data/site.js`.
- **Base path.** `base` comes from `VITE_BASE_PATH` (default `/`). Always build internal links and asset URLs with `sitePath()` from `src/utils/paths.js` rather than hard-coded absolute paths; in HTML use `%BASE_URL%`.
- **Content is data-driven.** Editable content is in `src/data/` (`site.js` = name/edition/host/links/nav, `sessions.js` = per-day sessions with unique `id`s, `participation.js` = venue, `organization.js` = UNIDEV intro). `src/sections/` render these. Session titles may contain `\n` for manual line breaks. Changing `site.edition` does not change the edition number baked into images in `public/assets/`.
- **Styles** are split by concern in `src/styles/` and aggregated by `index.css` (base → shared → layout → sections → motion → responsive).
- **Google Maps** (`src/sections/Guide.jsx`) uses `VITE_GOOGLE_MAPS_API_KEY` (Maps Embed API), read at build time. Locally set it in `.env.local` (see `.env.example`); in CI it comes from the repo secret of the same name.

## Deployment

Pushing to `main` runs `.github/workflows/jekyll-gh-pages.yml` (name is legacy; it builds Vite with Node 22, not Jekyll) and deploys `dist/` to GitHub Pages with `VITE_BASE_PATH: /`. If the site moves back to the repo sub-path, change that to `/unicode27/`. Leave `.openai/hosting.json` as is.

There is no registration, personal-data storage or admin functionality.
