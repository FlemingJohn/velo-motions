# CLAUDE.md

Follow [AGENTS.md](./AGENTS.md) and [CONTRIBUTING.md](./CONTRIBUTING.md) for all changes in **Velo Motions**.

## Key References

- **Code rules, folder layout & commit format:** [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Agent rules (including Next.js rules):** [AGENTS.md](./AGENTS.md)
- **PR template:** [.github/pull_request_template.md](./.github/pull_request_template.md)
- **Reference videos (organized by role):** [video-reference/INDEX.md](./video-reference/INDEX.md) (`video-reference/catalog.json`)

## Quick Rules

- Grouped folder per component/video (`.tsx`, `.interface.ts`, `.module.css`, hook, `components/`).
- Zero comments and zero inline CSS (`style={{}}`) in `src/` — use CSS modules + `useCssVariables`.
- Opaque `background-color: var(--bg-color)` base behind radial gradients.
- No `Math.random()`, no external image URLs, reuse `BrandLogo` and `CursorArrow`.
- Standalone scenes only in `src/remotion/Root.tsx` (no `FullVideo`).
- Keep `src/app/page.tsx` pure static HTML (no `@remotion/player`).
- Keep `zod` pinned to `4.6.7`.
- Render GIF previews at exact `672×378` (`15fps`, sequential `--concurrency=2`) into `docs/previews/`.
- One commit per file: `<type>: <short message>` (no multi-line body). Do not commit `next-env.d.ts` or `tsconfig.tsbuildinfo`.

## Commands

```bash
npm.cmd run dev        # Start landing page (http://localhost:3000)
npm.cmd run build      # Build static landing page
npm.cmd run studio     # Open Remotion Studio (http://localhost:3001)
npm.cmd run render -- <CompositionId> out/<name>.mp4
npm.cmd run typecheck  # Check TypeScript types
```
