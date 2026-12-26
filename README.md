![Velo Motions](./docs/banner.svg)

# Velo Motions

Fast, modular hackathon demo video studio built with **Next.js** and **Remotion**.

`remotion` · `nextjs` · `react` · `typescript` · `motion-graphics` · `product-demo` · `hackathon` · `MIT`

---

## About

**Velo Motions** turns product ideas into crisp, repeatable **1080p 30fps** demo videos without dragging clips on a timeline.

- **Modular by design:** Every video scene lives in its own folder with its component, sub-components, motion hook, interface, and CSS modules.
- **Brand-driven:** Change the product name, logo, colors, and copy once in `src/data/defaultProject.ts` and every scene updates together.
- **Fast landing page:** The marketing homepage (`/`) renders pure static HTML with zero video player overhead.
- **Zero clutter:** No inline CSS, no comments, simple readable names across every file.

---

## Motion Previews

`FullVideo` chains these scenes into one 1080p 30fps video (`819 frames` / `27.3s`):

`HeroShowcase` → `UiHover3D` → `WordToSentenceTyping` → `AiChatReply` → `FullStop` → `CallToAction`

---

### 1. Hero Showcase (`Opener`)

Logo in the center, two headlines that switch smoothly, and a rising product window.

![HeroShowcase](./docs/previews/hero-showcase.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/heroShowcase/`
- **Sub-components:** `BrandHeader`, `HeadlineSwitch`, `ProductWindow`, `DashboardGrid`

---

### 2. 3D UI Hover (`Problem`)

Dashboard tilts into 3D perspective while each card lifts off in sequence and settles back.

![UiHover3D](./docs/previews/3d-ui-hover.gif)

- **Duration:** `180 frames` (`6.0s`)
- **Folder:** `src/remotion/videos/uiHover3D/`
- **Sub-components:** `SideNav`, `FloatingCard`, `DashboardBoard`

---

### 3. Word to Sentence Typing (`Transition`)

Single lead word rises with bouncing ellipsis dots, sweeps into a caret, and expands into a typed sentence with follow-camera pan.

![WordToSentenceTyping](./docs/previews/word-to-sentence-typing.gif)

- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/wordToSentenceTyping/`
- **Sub-components:** `LeadWord`, `HighlightSweep`, `TypingSentence`

---

### 4. AI Chat Reply (`Feature`)

User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.

![AiChatReply](./docs/previews/ai-chat-reply.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChatReply/`
- **Sub-components:** `UserBubble`, `ReplyStream`

---

### 5. Full Stop (`Transition`)

Pill-bar dot launches upward, collapses into a period anchor, and reveals the statement right-to-left from blur to sharp.

![FullStop](./docs/previews/full-stop.gif)

- **Duration:** `133 frames` (`4.4s`)
- **Folder:** `src/remotion/videos/fullStop/`
- **Sub-components:** `InputBar`, `MorphDot`, `RevealText`

---

### 6. Call to Action (`Ending`)

Brand lockup with a rounded button that a cursor moves onto and clicks.

![CallToAction](./docs/previews/call-to-action.gif)

- **Duration:** `150 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/callToAction/`
- **Sub-components:** `ActionButton`, `ClickCursor`

---

## Project Structure

- `src/app/` — Fast landing page (`/`), zero video player loaded
- `src/styles/` — Theme tokens (`theme.css`) and base styles (`globals.css`)
- `src/data/` — Landing copy and default Remotion project data
- `src/shared/` — Code reused by 2+ folders (`BrandLogo`, `CursorArrow`, `useCssVariables`, project types)
- `src/components/` — Landing page sections, each grouped with its own `.tsx`, `.module.css`, and `.interface.ts`
- `src/remotion/videos/` — Modular Remotion videos, each with its own sub-components, hook, interface, and CSS modules
- `docs/` — SVG banner and animated GIF previews

---

## Commands & Local Setup

### Prerequisites
- Node.js 20+
- npm 10+
- Google Chrome (for local Remotion rendering)

### Install & Run

```bash
git clone <your-repo-url>
cd velo-motions
npm.cmd install
```

```bash
npm.cmd run dev        # Start the landing page (http://localhost:3000)
npm.cmd run build      # Build the static landing page
npm.cmd run studio     # Open Remotion Studio (http://localhost:3001)
npm.cmd run render     # Export out/full-video.mp4 (1080p, 30fps)
npm.cmd run typecheck  # Check TypeScript types
```

*(On macOS / Linux, use `npm` instead of `npm.cmd`.)*

---

## License

Released under the [MIT License](./LICENSE).
