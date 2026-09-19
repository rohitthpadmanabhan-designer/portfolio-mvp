# Rohitth Portfolio

A minimal personal portfolio built from the in-progress Figma design.

## Stack

- Next.js App Router and React
- TypeScript
- Motion for React
- shadcn/ui with Base UI accessible primitives
- Tailwind CSS v4 plus shadcn/ReUI tokens and the preserved portfolio CSS
- pnpm
- ReUI registry (`@reui`) for extra primitives and examples

## Getting started

```bash
pnpm install
pnpm dev
```

Open `http://localhost:5173` (also `http://127.0.0.1:5173`).

This is a Next.js application with Home, Work, About, and Thoughts routes. The component catalog is `http://localhost:5173/design-system`.

## Commands

```bash
pnpm dev       # Start the development server
pnpm lint      # Check source quality
pnpm build     # Type-check and create a production build
pnpm start     # Serve the production build on port 3000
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
│   ├── app/             App Router pages, layout, tokens, and portfolio CSS
├── package.json
├── components.json      shadcn configuration
└── next.config.ts
```

## Design source

- Figma file: [Portfolio — Minimal](https://www.figma.com/design/nM7eoKE0XkUYemC361A4bA/Portfolio---Minimal?node-id=15-4)
- Implemented routes: Home, Work, About, and Thoughts
- Current design notes: [docs/design-system.md](docs/design-system.md)
- Continuation plan: [docs/roadmap.md](docs/roadmap.md)

All Figma icons and logos used by the current screen are committed under `public/assets`. Do not replace these with approximations.

## UI dependency rule

Use semantic HTML first. Use the installed shadcn/Base UI components (and ReUI registry items) for complex accessible behavior, and Motion for React for interaction animation. Preserve the custom portfolio visual system on product routes rather than adopting library defaults.

## Migration and deployment

The Svelte safety checkpoint is `archive/svelte-pre-next` at `0dbe9af`. The Next.js migration lives on `feat/next-migration`.

For Vercel, use the Next.js framework preset, root `./`, build command `pnpm build`, and the framework-default output directory. Do not retain the former `vite build` or `dist` overrides. The production domain remains `rohitthux.com`; publishing is a separate approval step.

See [docs/next-migration.md](docs/next-migration.md) for validation, remaining placeholders, and rollback guidance.
