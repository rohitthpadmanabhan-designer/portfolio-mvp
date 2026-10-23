# Design system

This repository has two visual layers on one stack.

1. **Library** — Base UI + shadcn/ui + ReUI, switched with shadcn presets.
2. **This product** — Figma portfolio tokens and assets, mapped onto that library.

The living catalog is `/design-system` (not indexed, not in the dock). Portfolio routes stay on the 648px rail.

## Stack

| Layer | Role |
| --- | --- |
| [Base UI](https://base-ui.com) (`@base-ui/react`) | Headless behavior, portals, focus, ARIA |
| [shadcn/ui](https://ui.shadcn.com) | Source components in `src/components/ui` |
| [ReUI](https://reui.io) | Registry `@reui` — primitives and `c-*` examples |
| Portfolio Figma | Brand tokens in `src/app/portfolio-base.css` |

Import Base UI from `@base-ui/react`. The old package name `@base-ui-components/react` is not used.

Current shadcn preset: **Vega**, Base UI, Neutral, Lucide. `components.json` `style` is `base-vega`, which is also the `{style}` segment in the ReUI registry URL.

## Token files

Imported from `src/app/globals.css`, in this order:

| File | Owner | When it changes |
| --- | --- | --- |
| `tokens/reui.css` | ReUI status colors | Rarely |
| `tokens/shadcn-preset.css` | `:root` / `.dark` from the active preset | `pnpm dlx shadcn@latest apply <preset>` |
| `portfolio-base.css` | Figma brand for this site | Design updates |
| `tokens/project-theme.css` | Maps brand → semantic tokens | This product only |
| `portfolio-pages.css` | Route-specific layout | Page work |

`--accent` in portfolio CSS is brand orange. Tailwind `bg-accent` uses `--surface-soft` so hover fills are not orange. ReUI adds `--info`, `--success`, `--warning`, `--invert`, and matching `-foreground` tokens.

Theme uses both `html.dark` (preset) and `data-theme` (portfolio toggle). Keep them in sync.

## Base UI setup

The layout root `.root` uses `isolation: isolate` so portaled Dialog, Popover, Select, and Tooltip sit above page chrome. `body` is `position: relative` for iOS 26 Safari backdrops. Do not add `z-index` on overlay components.

## Customizing for another product

1. Keep Base UI and the `@reui` registry.
2. Pick a preset: `nova`, `vega`, `maia`, `lyra`, `mira`, `luma`, or a code from [ui.shadcn.com/create](https://ui.shadcn.com/create).
3. Ask before apply: **overwrite** (`apply`), **partial** (`apply --only theme,font`), **merge**, or **skip**.
4. Copy `:root` / `.dark` from `globals.css` into `tokens/shadcn-preset.css` if the CLI writes them to globals.
5. Replace or delete `portfolio-base.css` and `tokens/project-theme.css`.
6. ReUI installs follow `components.json` `style` (`base-nova`, `base-vega`, …).

```bash
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add @reui/c-button-2
pnpm dlx shadcn@latest apply vega
```

Paid ReUI blocks need `REUI_LICENSE_KEY` in `.env.local` and the authenticated `@reui` object in `components.json`. See `.env.example`. Cursor MCP is configured in `.cursor/mcp.json` (`https://mcp.reui.io`).

## Portfolio layout (Figma)

- Desktop canvas reference: `1440 × 1024`
- Primary content rail: `648px`
- Desktop page inset: `36px` top and `24px` horizontal safety padding
- Major vertical section gap: `36px`
- Bottom dock fixed and centered. Tray is locked glass: dark `rgb(51 51 51 / 56%)`, light `rgb(247 247 247 / 78%)` with `--dock-glass` blur. Do not restyle per route.
- Mobile breakpoint: `720px`; narrow-grid breakpoint: `440px`

### Typography

| Role | Family | Size / line-height | Weight |
| --- | --- | --- | --- |
| Display | Instrument Serif | 32 / 40 | 400 |
| Large paragraph | Geist | 18 / 24 | 400 |
| Body | Geist | 16 / 24 | 400 |
| Small label | Geist | 14 / 20 | 500 |
| Extra-small label | Geist | 12 / 16 | 500 |
| Section label | Geist Mono | 14 / 20 | 500 |

### Brand tokens (`portfolio-base.css`)

| Token | Dark value | Intent |
| --- | --- | --- |
| `--page` | `#171717` | Canvas and dark controls |
| `--surface-soft` | `#262626` | Segmented controls and labels |
| `--surface-raised` | `#333333` | Raised/gradient surface start |
| `--text` | `#ffffff` | Primary text |
| `--text-muted` | `#a3a3a3` | Supporting text |
| `--stroke` | `#333333` | Soft borders |
| `--stroke-strong` | `#5c5c5c` | Grid borders |
| `--accent` | `#e16614` | Brand / active navigation |
| `--dock-background` | `rgb(51 51 51 / 56%)` | Dock tray. Light: `rgb(247 247 247 / 78%)` plus `--dock-glass` |
| `--success` | `#1fc16b` | Availability status |

Radius scale: `6px`, `10px`, and `16px`.

## Component boundaries

- `site-header.tsx`: identity, social links, availability, theme control, and intro copy
- `ThemeToggle`: light/dark; writes `data-theme` and `.dark`
- `ClientGrid`, `Dock`, `ExperienceAccordion`: product UI
- `src/components/ui/*`: library primitives
- `/design-system`: catalog for those primitives

Native semantic HTML first. Use installed shadcn/Base UI when keyboard, focus, portals, or ARIA need a primitive. Motion for React for interaction. Do not add a second component system.

## Assets

Exact Figma exports live in `public/assets`. Never use expiring Figma MCP URLs in production markup.

**Social preview (Open Graph / LinkedIn / X):** Edit `public/assets/social-banner.svg`, then run `pnpm generate:og` to refresh `public/assets/og-cover.png` (1200×630). Site metadata reads that PNG via `src/lib/site-metadata.ts`.

## Accessibility

- Icon-only controls need an accessible name
- Visible focus and `prefers-reduced-motion`
- Dialog, Sheet, and Drawer always include a Title
- Verify about `1440px`, `720px`, and `390px`
