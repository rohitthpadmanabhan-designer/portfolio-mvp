# Continuation roadmap

The repository now uses Next.js App Router. Home, Work, About, and Thoughts are implemented; their visual system and content were preserved during the migration.

## Recommended order

1. Review the migrated pages before publishing.
2. Continue Thoughts as its own route; decide its content model before adding a CMS.
3. Connect real social and case-study destinations when supplied.
4. Define Experiments, Gallery, and Listening behavior before implementing those routes.
5. Add automated component and route tests as reusable behavior expands.

## Before implementing a Figma screen

- Read the exact target node with Figma design context.
- Check for reusable components and tokens already present here.
- Download and commit new exported assets immediately.
- Adapt the frame responsively instead of copying fixed coordinates.
- Run `pnpm build` and visually compare desktop and mobile layouts.

## Known placeholders

- Social links currently use local hash URLs.
- Home, Work, About, and Thoughts dock items navigate; Experiments, Gallery, and Listening are placeholders.
- Theme preference is persisted locally.
- Thoughts suggestion submission is a front-end prototype and has no backend persistence.
- Work cards still use hash destinations for unfinished studies.
- Work index is CMS-backed. Daily publishing is `/admin` (login → collections → editor → publish). `src/data/work.ts` is the fallback until Sanity env vars are set.
