# Velo Motions

Fast, modular hackathon demo video studio built with Next.js and Remotion.

## Commands

```bash
npm.cmd run dev
npm.cmd run build
npm.cmd run studio
npm.cmd run render
npm.cmd run typecheck
```

## Structure

- `src/app/` — Landing page (`/`), fast with no video player loaded
- `src/styles/` — Theme tokens (`theme.css`) and base styles (`globals.css`)
- `src/data/` — Landing copy and default Remotion project data
- `src/shared/` — Code reused by 2+ folders (`BrandLogo`, `CursorArrow`, `useCssVariables`, project types)
- `src/components/` — Landing page sections, each grouped with its own `.tsx`, `.module.css`, and `.interface.ts`
- `src/remotion/videos/` — Modular Remotion videos (`heroShowcase`, `callToAction`), each with its own sub-components, hook, interface, and CSS modules
