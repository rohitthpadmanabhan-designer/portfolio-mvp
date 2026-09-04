# Next.js migration

## Safety and scope

The complete Svelte runtime was checkpointed on `archive/svelte-pre-next` at `0dbe9af` before any replacement. The migration is isolated on `feat/next-migration`; no remote push or production deployment is part of this change.

Home, Work, About, and Thoughts were ported to App Router routes. Content data, exact assets, resume PDF, portfolio CSS tokens, theme persistence, dock magnification, card motion, signature timing, and responsive rules are preserved. Assets moved from `static` to `public`.

## Framework changes

Next.js and React replace SvelteKit and Vite. Motion for React replaces svelte-motion. shadcn/Base UI provides the experience accordion, tooltips, and button foundation. pnpm remains the package manager. Its `allowBuilds` configuration permits only the required `unrs-resolver` install script.

## Validation

The isolated migration and final project root both pass production compilation, TypeScript validation, and static generation of all four routes. The webpack production-build fallback was used because the restricted Windows process sandbox blocked a Turbopack CSS worker.

Browser checks covered all four desktop routes, light/dark switching, active dock color, and single-open experience accordion behavior. No browser console errors were present during those checks. Lint reports no errors and 25 native-image warnings; exact existing asset rendering was retained for migration parity.

## Known inherited placeholders

Social and work-card destinations use hashes. Experiments, Gallery, and Listening have no routes yet. Thoughts suggestions are not persisted. No CMS, analytics, authentication, or new backend service was added.

## Deployment handoff

Use Vercel's Next.js preset, root `./`, `pnpm build`, and the framework-default output directory. Remove any former `vite build` and `dist` overrides before deployment. Keep `rohitthux.com` as production. Review a preview deployment before merging the migration into the production branch.

## Recovery

Do not reset or overwrite the migration branch to recover the old app. Create a separate checkout/worktree from `archive/svelte-pre-next` and install its locked dependencies. The checkpoint preserves the original Svelte source and assets without rewriting shared history.
