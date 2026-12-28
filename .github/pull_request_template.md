## Title Format
<!-- Use a short one-line title: <type>: <short summary> (e.g., feat: add word wheel component) -->

## Description
- **What changed:**
- **Why:**
- **Component / Template ID:**
- **Role (`Opener` | `Problem` | `Transition` | `Feature` | `Ending`):**
- **Duration (`frames` / `seconds` @ `30fps`):**
- **Sub-components:**

## Reference Video
- **Reference link (URL):** https://wevi.ai/templates/
- **Reference video (attach `.mp4` or include local path):** `video-reference/<role>/<slug>.mp4`

## Screenshots & Preview GIF
<!-- Attach peak frame screenshot(s) and/or the rendered 672x378 GIF from docs/previews/<slug>.gif -->

| Preview GIF (`672x378`) | Peak Frame Screenshot |
| --- | --- |
| ![Preview GIF]() | ![Screenshot]() |

## Checklist
- [ ] Component lives in its own grouped folder with `.tsx`, `.interface.ts`, `.module.css`, hook, and `components/`
- [ ] Zero comments (`//`, `/* */`, `{/* */}`) in `.ts`, `.tsx`, and `.css` files
- [ ] Zero inline CSS (`style={{}}`) — dynamic values passed via `useCssVariables`
- [ ] Opaque `background-color: var(--bg-color)` base behind gradients
- [ ] Deterministic animation only (no `Math.random()`)
- [ ] Simple naming and light/regular typography (`400`–`500`)
- [ ] No external photo/image URLs (vector SVGs or shared `BrandLogo` / `CursorArrow` reused)
- [ ] Wired into `template.ts`, `project.ts`, `registry.ts`, and `Root.tsx` (standalone composition — no `FullVideo`)
- [ ] Landing page (`/`) stays static with no Remotion Player
- [ ] `npm.cmd run typecheck` passed
- [ ] `npm.cmd run build` passed *(if landing page changed)*
- [ ] Preview GIF rendered at exact `672x378` and visually checked
- [ ] `README.md` updated with full-width preview section (no table)
- [ ] One commit per file using `<type>: <short message>` (no multi-line body)
- [ ] `AGENTS.md`, `next-env.d.ts`, and `tsconfig.tsbuildinfo` not committed
