# Synara handoff — Rohitth portfolio

Paste this file (or `@docs/synara-handoff.md`) as the first project context in Synara. Cursor-specific paths (`.cursor/rules`) are duplicated here so they are not required.

**Owner:** Rohitth Padmanabhan, Product Designer. Prefers working in code; treat design language as implementation intent. Do not ask him to translate “tighter / heavier / match Figma” into CSS.

**Live site:** https://rohitth.space (also www.rohitth.space)  
**Git remote:** https://gitlab.com/rohitthux-porfoltio/portfolio-mvp.git  
**Vercel project:** `portfolio-mvp` (team `hello-47476311s-projects`). Production tracks GitLab `main`.  
**Local:** `pnpm install` then `pnpm dev` → http://localhost:5173

---

## What this product is

A personal portfolio from Figma **Portfolio — Minimal**:  
https://www.figma.com/design/nM7eoKE0XkUYemC361A4bA/Portfolio---Minimal?node-id=15-4

Figma is the visual source of truth. Do not redesign screens unless asked. Download and commit new Figma assets under `public/assets`; never leave expiring Figma MCP URLs in markup.

---

## Stack (locked)

- Next.js 16 App Router, React 19, TypeScript
- Tailwind CSS v4 + **custom portfolio CSS** (the look of the site)
- shadcn/ui on **Base UI** (`@base-ui/react`), preset **Vega**, Lucide
- ReUI registry `@reui` for extra primitives / catalog
- Motion for React (`motion`)
- pnpm (`pnpm@11.25.0`, keep `pnpm-lock.yaml`)
- Sanity exists for Work CMS (`next-sanity`) but daily `/admin` UI is **not shipped**

Do not add another component library, animation library, or CSS framework.

Read Next.js docs in `node_modules/next/dist/docs/` before using APIs; this Next 16 differs from older training data. `AGENTS.md` is auto-rewritten by `next dev` — do not put project rules there.

---

## Commands

```bash
pnpm dev            # localhost:5173
pnpm lint
pnpm build
pnpm verify         # lint + build — run before finishing implementation
pnpm generate:og    # Cover.png → public/assets/og-cover.png (1200×630)
pnpm optimize:media
```

---

## Architecture

| Path | Role |
| --- | --- |
| `src/app/` | Routes, layout, CSS |
| `src/components/` | Product UI |
| `src/components/ui/` | shadcn/Base UI primitives |
| `src/data/` | Nav, work fallback, about, thoughts, experiments |
| `src/lib/` | work fetch, motion, metadata, utils |
| `src/sanity/` | Sanity schema/client (CMS, incomplete UI) |
| `public/assets/` | Exact Figma exports |
| `docs/` | Design system, roadmap, this handoff |
| `.cursor/rules/portfolio.mdc` | Same conventions (Cursor only) |

Keep pages thin. Static content in Server Components. Client Components only for browser state (theme, dock, accordion, motion).

### Routes (shipped)

| Route | Notes |
| --- | --- |
| `/` | Home |
| `/work` | Featured cover cards + Internet things rows. Others section renders only if CMS has items |
| `/work/aus` | Custom AUS case study |
| `/work/governance-agent` | Custom Rocketlane case study |
| `/work/[slug]` | Shared template for Sanity `pageLayout: template` |
| `/about` | Story, experience accordion, internships, certs, stack |
| `/thoughts` | Writing + reading folders |
| `/thoughts/writing`, `/thoughts/writing/[slug]` | Two articles: `coding-feels-different-now`, `pms-using-context-machines` |
| `/thoughts/reading` | Reading collection |
| `/experiments` | Mosaic |
| `/design-system` | Primitive catalog, not in dock |

Dock: Home, Work, About, Thoughts, Experiments navigate. **Gallery** and **Listening** are “coming soon”. Ask Ro is not a product.

Shared chrome: `SiteChrome` in layout owns **Dock** + **ScrollFade**. Do not add Dock/ScrollFade on individual pages. Long pages keep `.scroll-fade` (hidden at top and bottom).

---

## Design system (do not improvise)

Full detail: `docs/design-system.md`.

- Desktop canvas `1440×1024`, **content rail 648px**, inset 36px top / 24px sides, section gap 36px
- Breakpoints: 720px mobile, 440px narrow
- Type: Instrument Serif 32/40 display; Geist 18/24, 16/24, 14/20, 12/16; Geist Mono 14/20 section labels
- Brand tokens in `src/app/portfolio-base.css`. `--accent` `#e16614` is brand orange / active dock. Do not use orange for generic Tailwind `bg-accent` (mapped to `--surface-soft`)
- Dock glass: dark `rgb(51 51 51 / 56%)`, light `rgb(247 247 247 / 78%)`. Do not restyle per route
- Theme: persist `localStorage` key `portfolio-theme`; keep `html.dark` and `data-theme` in sync
- Radius: 6 / 10 / 16
- Verify ~1440, 720, 390. Visible focus. `prefers-reduced-motion`

CSS load order (via `globals.css`): ReUI tokens → shadcn preset → `portfolio-base.css` → `tokens/project-theme.css` → `portfolio-pages.css`.

Social OG image: edit `public/assets/Cover.png`, run `pnpm generate:og`. Metadata uses `public/assets/og-cover.png` via `src/lib/site-metadata.ts`. Never point OG at legacy RohitthUX art.

---

## Content model — Work (next build)

Collections (one document type, one collection each):

| Collection | `/work` UI |
| --- | --- |
| **Featured** | Large cover cards, ordered, ~2 |
| **Others** | Compact rows (same as Internet things) |
| **Internet things** | Compact rows — live products (DunTasks, dorp.cc, …) |

Fields: slug, title, short description, collection, order, published. Featured needs cover + alt. Others + Internet things need icon/thumb. Destination: `/work/[slug]` or external URL.

`pageLayout`: `none` (link only) | `template` | `custom` (AUS + Governance stay custom in code).

Sanity schema: `src/sanity/schemaTypes/workProject.ts`. Fetch: `src/lib/work.ts`. Fallback: `src/data/work.ts` when `NEXT_PUBLIC_SANITY_PROJECT_ID` is empty.

**Missing for CMS to be usable:** `/admin` (or `/studio`) routes. Docs mention them; they are not in `src/app`. Schema + fetch exist. Until env is set, Work uses static data (AUS, Governance Agent, DunTasks, Buildyourkeys `#` placeholder).

---

## Environment

Copy `.env.example` → `.env.local`:

```
REUI_LICENSE_KEY=          # optional paid ReUI
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-09-21
SANITY_API_TOKEN=
ADMIN_PASSWORD=
```

Do not commit secrets. Vercel env must match for production CMS.

---

## Quality bar

- Semantic HTML; icon-only controls need accessible names
- Desktop + mobile
- `pnpm lint` and `pnpm build` before calling work done
- Do not commit `.next`, `out`, `node_modules`
- Prefer existing components/tokens over new abstractions
- Match Figma before “improving” it

Known non-blockers on prod: Home can show a React hydration warning in Next overlay; 27 ESLint `no-img-element` warnings (intentional Figma assets).

---

## Shipped vs next

**Shipped on prod (`main` → rohitth.space):** Home, Work (featured + internet things), AUS + Governance case studies, About, Thoughts + 2 writings, Experiments, real social URLs, persisted theme, dock, case-study chapter scrubbers.

**Do next:** Work CMS so Rohitth can publish Featured / Others / Internet things without code. Then seed Others, dorp.cc, replace Buildyourkeys `#`.

**Later:** Gallery, Listening, Ask Ro, Thoughts CMS, persist suggestion form.

---

## Git / deploy

- Conventional commits (`feat`, `fix`, `chore`, `docs`, `refactor`)
- Host is **GitLab**, not GitHub
- Production: push/merge to `main`; Vercel Next.js preset, root `./`, `pnpm build`, default output. Domain **rohitth.space** (README still mentions rohitthux.com in places — live alias is rohitth.space)
- Svelte checkpoint: `archive/svelte-pre-next` @ `0dbe9af` (do not restore unless asked)

---

## Cursor → Synara mapping

| Cursor | Use in Synara |
| --- | --- |
| This file | Project instructions / first message |
| `.cursor/rules/portfolio.mdc` | Same rules, already inlined above |
| `docs/design-system.md` | Read before visual work |
| `docs/roadmap.md` | Stale in places; prefer “Shipped vs next” here |
| Figma MCP / ReUI MCP | Connect equivalent tools in Synara if available |
| User is Designer | Implement; don’t ask for CSS translations |

**First session prompt for Synara:**

> You are working on Rohitth’s personal portfolio. Read `docs/synara-handoff.md`, `docs/design-system.md`, and `README.md`. Stack is Next.js 16 + React + Tailwind + portfolio CSS + shadcn/Base UI. Do not redesign. Next product work is a Work CMS (Featured cards, Others and Internet things as compact rows). Live site is rohitth.space.
