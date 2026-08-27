# Rohitth Portfolio

A minimal personal portfolio built from the in-progress Figma design.

## Stack

- Svelte 5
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

Do not open `index.html` directly with a `file://` URL. This is a Svelte/Vite application and needs the development server.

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
├── public/assets/       Local exports from Figma
├── src/
│   ├── components/      Reusable interface components
│   ├── data/            Navigation and future content data
│   ├── App.svelte       Page composition
│   ├── main.ts          Svelte entry point
│   └── styles.css       Tokens, global styles, and component styles
├── index.html
├── package.json
├── svelte.config.js
└── vite.config.ts
```

## Design source

- Figma file: [Portfolio — Minimal](https://www.figma.com/design/nM7eoKE0XkUYemC361A4bA/Portfolio---Minimal?node-id=15-4)
- Implemented reference frame: Home, node `24:11`
- Current design notes: [docs/design-system.md](docs/design-system.md)
- Continuation plan: [docs/roadmap.md](docs/roadmap.md)

All Figma icons and logos used by the current screen are committed under `public/assets`. Do not replace these with approximations.

## UI dependency rule

Use semantic HTML and native browser controls first. Use Bits UI only for complex behavior such as dialogs, popovers, comboboxes, selects, and focus-managed menus. AlignUI remains the visual reference; it is not a runtime dependency.
