# Rohitth Portfolio

A minimal personal portfolio built from the in-progress Figma design.

## Stack

- SvelteKit 2 and Svelte 5
- TypeScript
- Vite
- Bits UI for complex accessible primitives
- Plain CSS with project-level design tokens
- pnpm

## Getting started

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

This is a SvelteKit application and needs the development server; there is no standalone `index.html` entry point.

## Commands

```bash
pnpm dev       # Start the development server
pnpm build     # Type-check and create a production build
pnpm preview   # Preview the production build
```

## Project structure

```text
.
├── .cursor/rules/       Cursor project guidance
├── docs/                Design and implementation notes
├── static/assets/       Local exports from Figma
├── src/
│   ├── components/      Reusable interface components
│   ├── data/            Navigation and future content data
│   ├── routes/          SvelteKit pages and layouts
│   ├── app.html         SvelteKit document template
│   └── styles.css       Tokens, global styles, and component styles
├── package.json
├── svelte.config.js
└── vite.config.ts
```

## Design source

- Figma file: [Portfolio — Minimal](https://www.figma.com/design/nM7eoKE0XkUYemC361A4bA/Portfolio---Minimal?node-id=15-4)
- Implemented reference frames: Home (`24:11`) and Work (`123:3617`)
- Current design notes: [docs/design-system.md](docs/design-system.md)
- Continuation plan: [docs/roadmap.md](docs/roadmap.md)

All Figma icons and logos used by the current screen are committed under `static/assets`. Do not replace these with approximations.

## UI dependency rule

Use semantic HTML and native browser controls first. Use Bits UI only for complex behavior such as dialogs, popovers, comboboxes, selects, and focus-managed menus. AlignUI remains the visual reference; it is not a runtime dependency.
