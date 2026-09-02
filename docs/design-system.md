# Design system foundation

This document records the decisions extracted from the Figma Home frame so future screens remain consistent.

## Layout

- Desktop canvas reference: `1440 × 1024`
- Primary content rail: `648px`
- Desktop page inset: `36px` top and `24px` horizontal safety padding
- Major vertical section gap: `36px`
- The bottom dock is fixed and centered
- Mobile breakpoint: `720px`; narrow-grid breakpoint: `440px`

## Typography

| Role | Family | Size / line-height | Weight |
| --- | --- | --- | --- |
| Display | Instrument Serif | 32 / 40 | 400 |
| Large paragraph | Geist | 18 / 24 | 400 |
| Body | Geist | 16 / 24 | 400 |
| Small label | Geist | 14 / 20 | 500 |
| Extra-small label | Geist | 12 / 16 | 500 |
| Section label | Geist Mono | 14 / 20 | 500 |

Fonts are currently imported in `src/styles.css`. If self-hosting is introduced, keep the CSS family names unchanged.

## Core tokens

Tokens live on `:root` in `src/styles.css`.

| Token | Dark value | Intent |
| --- | --- | --- |
| `--page` | `#171717` | Canvas and dark controls |
| `--surface-soft` | `#262626` | Segmented controls and labels |
| `--surface-raised` | `#333333` | Raised/gradient surface start |
| `--text` | `#ffffff` | Primary text |
| `--text-muted` | `#a3a3a3` | Supporting text |
| `--stroke` | `#333333` | Soft borders |
| `--stroke-strong` | `#5c5c5c` | Grid borders |
| `--accent` | `#e16614` | Active navigation state |
| `--success` | `#1fc16b` | Availability status |

Radius scale: `6px`, `10px`, and `16px`.

## Component boundaries

- `SiteHeader.svelte`: identity, social links, availability, theme control, and intro copy
- `ThemeToggle`: local light/dark theme interaction
- `ClientGrid`: section label and client-logo grid
- `Dock`: persistent primary navigation and Ask Ro action
- `IconButton`: accessible dock icon primitive

Keep route composition in `src/routes`, reusable interface behavior in `src/components`, and repeated content models in `src/data`.

## Primitive policy

- Native semantic HTML is the default foundation.
- Bits UI is the only approved headless primitive dependency.
- Use Bits UI when keyboard behavior, focus management, portals, or ARIA state is difficult to implement reliably with native HTML.
- Do not add shadcn-svelte, Base UI, Radix UI, Tailwind, or another component system.
- Style Bits UI primitives with the existing AlignUI-derived CSS tokens.

## Asset policy

The current brand, client, social, theme, and navigation assets are exact Figma exports stored in `static/assets`.

- Preserve the exported files when refactoring components.
- Add descriptive filenames for new exports.
- Never reference Figma MCP URLs directly; they expire.
- Prefer SVG for icons and PNG/JPEG/WebP for raster artwork.
- Set explicit width and height for icon images.

## Accessibility and responsive behavior

- Icon-only controls require an accessible label.
- Decorative images use empty alt text.
- Company marks use the company name as alt text.
- Keyboard focus states must remain visible.
- Respect `prefers-reduced-motion`.
- Verify changes at approximately `1440px`, `720px`, and `390px` widths.
