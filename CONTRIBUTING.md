# Contributing to Velo Motions

Thanks for contributing to **Velo Motions**. Follow these rules so every motion component stays clean, modular, fast, and easy for anyone to read.

---

## Code Rules

1. **Modular & grouped folders** — Every video scene and UI component lives in its own folder with its own `.tsx`, `.interface.ts`, `.module.css`, and hook (`use<Name>.ts`). Break complex visuals into small sub-components inside `components/`.
2. **No comments** — Do not write `//`, `/* */`, or `{/* */}` comments in `.ts`, `.tsx`, or `.css` files. Code and names should explain themselves.
3. **No inline CSS** — Never use `style={{ ... }}` or `style="..."` in JSX. Put all static styling in `.module.css` and pass dynamic animated values through `@/shared/hooks/useCssVariables`.
4. **Opaque backgrounds in videos** — Always set an explicit opaque `background-color: var(--bg-color)` base behind radial gradients so Remotion never renders black transparency blotches.
5. **Deterministic motion only** — Never use `Math.random()`. Drive every animation from `useCurrentFrame()` and deterministic math.
6. **Simple naming** — Use clear, plain English names for folders, files, props, variables, and CSS classes. No jargon or cryptic abbreviations.
7. **Clean typography** — Prefer light and regular font weights (`400`–`500`) instead of bulky `700`–`800` weights. Give masks and animated text enough vertical padding so descenders and blurs never clip.
8. **Reuse shared pieces** — Reuse `BrandLogo` and `CursorArrow` from `src/shared/components/` instead of duplicating them. Do not add external photo/image URLs; use clean vector SVGs.
9. **Keep `/` fast** — Never load `@remotion/player` or video runtime code on the landing page (`src/app/page.tsx`).
10. **Exact Zod version** — Keep `zod` pinned to match Remotion (`4.6.7`) so composition schemas stay compatible.
11. **Standalone scenes only** — Each motion component is registered as its own standalone `<Composition>` in `src/remotion/Root.tsx`. Do not re-add a stitched `FullVideo` composition.

---

## Project Structure

```text
velo-motions/
├── .github/
│   └── pull_request_template.md
├── docs/
│   ├── banner.svg
│   └── previews/                      # Looping 672x378 GIF previews
├── video-reference/                   # Organized Wevi reference clips
│   ├── INDEX.md                       # Browsable catalog by role
│   ├── catalog.json                   # Metadata, source URLs & local paths
│   ├── opener/                        # 30 opener clips
│   ├── problem/                       # 3 problem clips
│   ├── transition/                    # 12 transition clips
│   ├── feature/                       # 57 feature clips
│   └── ending/                        # 1 ending clip
├── public/assets/
├── src/
│   ├── app/                           # Static landing page (/)
│   ├── styles/                        # theme.css & globals.css
│   ├── data/                          # landingContent.ts & defaultProject.ts (defaultBrand)
│   ├── shared/                        # Shared code reused by 2+ folders
│   │   ├── types/                     # css.d.ts, template.ts, project.ts
│   │   ├── hooks/                     # useCssVariables.ts
│   │   └── components/                # brandLogo/, cursorArrow/
│   ├── components/                    # Landing page sections (grouped)
│   └── remotion/
│       ├── index.ts                   # registerRoot entry
│       ├── Root.tsx                   # Standalone <Composition> entries
│       ├── registry.ts                # Template metadata catalog
│       └── videos/
│           └── <camelCaseName>/
│               ├── <PascalName>.tsx
│               ├── <PascalName>.interface.ts
│               ├── <PascalName>.module.css
│               ├── use<PascalName>.ts
│               └── components/
│                   └── <subName>/
│                       ├── <SubName>.tsx
│                       ├── <SubName>.interface.ts
│                       └── <SubName>.module.css
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── package.json
└── remotion.config.ts
```

---

## Using `video-reference/`

All 103 downloaded Wevi template preview clips live inside `video-reference/`, organized by story role:

- `video-reference/opener/` — 30 openers
- `video-reference/problem/` — 3 problem scenes
- `video-reference/transition/` — 12 transitions
- `video-reference/feature/` — 57 feature scenes
- `video-reference/ending/` — 1 ending scene

To pick and build a new component:

1. Open `video-reference/INDEX.md` (or search `video-reference/catalog.json`) and choose a template not already listed in `src/remotion/registry.ts`.
2. Watch `video-reference/<role>/<slug>.mp4` to capture exact duration (`30fps`), layout, pacing, and motion beats.
3. Build the scene in `src/remotion/videos/<camelCaseName>/` using clean, brand-driven props (no hardcoded *Lorem ipsum*, no external image URLs).
4. Set `referenceVideo` in `src/remotion/registry.ts` to `video-reference/<role>/<slug>.mp4`.
5. Include both the `sourceUrl` from `video-reference/catalog.json` and the clip (`video-reference/<role>/<slug>.mp4` or attached `.mp4`) in your pull request.

*(Note: `video-reference/**/*.mp4` is ignored in `.gitignore` to keep the Git repo lightweight while keeping `INDEX.md` and `catalog.json` tracked.)*

---

## Adding a New Motion Component

1. Create `src/remotion/videos/<camelCaseName>/` following the grouped folder layout above.
2. Wire it into these **4 shared files**:
   - `src/shared/types/template.ts` — add the kebab-case slug to `TemplateName`.
   - `src/shared/types/project.ts` — add `<name>DataSchema`, `<name>PropsSchema`, and `<Name>Data` type.
   - `src/remotion/registry.ts` — add one entry to `VIDEO_TEMPLATES`.
   - `src/remotion/Root.tsx` — add one standalone schema-typed `<Composition>` using `defaultBrand`.
3. Render its preview GIF into `docs/previews/<slug>.gif` at **exact `672×378`** (`15fps`, looping):

```bash
.\node_modules\.bin\remotion.cmd render src/remotion/index.ts <CompositionId> <temp-dir> --sequence --image-format=jpeg --scale=0.35 --every-nth-frame=2 --concurrency=2 --overwrite --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
ffmpeg -y -framerate 15 -i <temp-dir>/element-%02d.jpeg -vf palettegen=max_colors=96:stats_mode=diff <temp-dir>/palette.png
ffmpeg -y -framerate 15 -i <temp-dir>/element-%02d.jpeg -i <temp-dir>/palette.png -lavfi "paletteuse=dither=bayer:bayer_scale=4" -loop 0 docs/previews/<slug>.gif
```

4. Add a full-width preview section (no table) in `README.md`.

---

## Verification Checklist

Run before opening a PR:

- Confirm **0 comments** and **0 inline styles** across all `.ts`, `.tsx`, and `.css` files in `src/`.
- Run `npm.cmd run typecheck` — must exit `0`.
- Run `npm.cmd run build` if you edited landing page files (`src/app/`, `src/components/`, `src/styles/`).
- Confirm new GIF previews are **exact `672×378`** (`16:9`).
- Visually inspect peak mid-frames of each new component (check alignment, contrast, descenders, blurs, and opaque backgrounds).

---

## Commit Structure

- **One commit per file** — keep history granular and easy to revert.
- **Short one-line `<type>: <short message>`** — no multi-line commit body.
- Allowed types:
  - `feat` — new component, hook, interface, type, or feature
  - `style` — CSS module, theme, or typography changes
  - `fix` — bug fix, clipping fix, or dimension fix
  - `docs` — README, CONTRIBUTING, banner, or preview GIF updates
  - `chore` — config, license, dependencies, or `.github/` templates

Examples:

```text
feat: add button word component
feat: add button word interface
style: add button word styles
fix: match 3d ui hover gif dimensions
docs: add button word preview gif
chore: add pull request template
```

Do **not** commit generated local files: `AGENTS.md`, `next-env.d.ts`, or `tsconfig.tsbuildinfo`.

---

## Pull Request Process

1. Branch from `main`.
2. Make one commit per file following the format above.
3. Open a PR — GitHub automatically loads `.github/pull_request_template.md`.
4. Fill in **every section**, including:
   - Clear `<type>: <short summary>` title
   - Short description of what changed
   - **Both** the reference video URL link and the attached/local reference video clip
   - Screenshots / `672×378` rendered GIF preview
   - Completed verification checklist
