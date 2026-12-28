# Velo Motions Agent Rules

Before editing any file, read and follow:

- **Contributing guide & full code rules:** [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Pull request template:** [.github/pull_request_template.md](./.github/pull_request_template.md)
- **Video reference catalog:** [video-reference/INDEX.md](./video-reference/INDEX.md) and `video-reference/catalog.json`

## Required Rules

- **Modular & grouped folders:** Every video scene lives in `src/remotion/videos/<camelCaseName>/` with its own `.tsx`, `.interface.ts`, `.module.css`, `use<Name>.ts`, and `components/` subfolder.
- **No comments:** Zero `//`, `/* */`, or `{/* */}` comments in `.ts`, `.tsx`, and `.css` files.
- **No inline CSS:** Zero `style={{ ... }}` or `style="..."` in JSX. Use `.module.css` and `@/shared/hooks/useCssVariables` for animated values.
- **Opaque backgrounds:** Always set an opaque `background-color: var(--bg-color)` base behind radial gradients.
- **Deterministic motion:** Never use `Math.random()`. Drive animations from `useCurrentFrame()`.
- **Simple naming & light type:** Plain English names; prefer weights `400`–`500` over bulky `700`–`800`.
- **Shared assets:** Reuse `BrandLogo` and `CursorArrow` from `src/shared/components/`. Do not add external photo/image URLs.
- **Standalone scenes only:** Wire new scenes into `src/shared/types/template.ts`, `src/shared/types/project.ts`, `src/remotion/registry.ts`, and `src/remotion/Root.tsx`. Do not re-add `FullVideo`.
- **Keep `/` static:** Never load `@remotion/player` on `src/app/page.tsx`.
- **Exact Zod version:** Keep `zod` pinned to `4.6.7`.
- **GIF previews:** Render to `docs/previews/<slug>.gif` at exact `672×378` (`15fps`, sequential `--concurrency=2`) and add a full-width preview section in `README.md` (no table).
- **Commits:** One commit per file using short single-line `<type>: <short message>` (no multi-line body). Allowed types: `feat`, `style`, `fix`, `docs`, `chore`. Do not commit `next-env.d.ts` or `tsconfig.tsbuildinfo`.

## Verification

- Scan `src/` for zero comments and zero inline `style=` attributes.
- Run `npm.cmd run typecheck` (exit `0`).
- Run `npm.cmd run build` when landing page files change.
- Visually inspect peak mid-frames of every new or changed Remotion component.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
