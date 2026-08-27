# Continuation roadmap

The current repository implements the Home foundation only. The Figma file also contains in-progress Work, About, Thoughts/Experiments, gallery, and other content frames.

## Recommended order

1. Introduce routing once a second real page is implemented.
2. Convert the dock items from buttons to route-aware links.
3. Extract a shared page header variant for secondary pages.
4. Move portfolio copy and project entries into typed files under `src/data`.
5. Build the Work index and reusable project-card component.
6. Build About and long-form content primitives.
7. Connect the Ask Ro action only after its interaction and data boundaries are defined.
8. Add unit/component tests when reusable behavior expands.

## Before implementing a Figma screen

- Read the exact target node with Figma design context.
- Check for reusable components and tokens already present here.
- Download and commit new exported assets immediately.
- Adapt the frame responsively instead of copying fixed coordinates.
- Run `pnpm build` and visually compare desktop and mobile layouts.

## Known placeholders

- Social links currently use local hash URLs.
- Dock controls are visual foundations and do not navigate yet.
- Theme preference is not persisted between sessions.
- Ask Ro has no attached product behavior.
- Portfolio content is currently static and can later move to a CMS or local content layer.
