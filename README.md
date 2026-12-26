# Velo Motions

Fast, modular hackathon demo video studio built with Next.js and Remotion.

## Commands

```bash
npm.cmd run dev        # Start the landing page (http://localhost:3000)
npm.cmd run build      # Build the static landing page
npm.cmd run studio     # Open Remotion Studio (http://localhost:3001)
npm.cmd run render     # Export out/full-video.mp4 (1080p, 30fps)
npm.cmd run typecheck  # Check TypeScript types
```

## Motion Previews

`FullVideo` chains these scenes into one 1080p 30fps video (`600 frames` / `20s`):

`HeroShowcase` → `UiHover3D` → `AiChatReply` → `CallToAction`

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

### 3. AI Chat Reply (`Feature`)

User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.

![AiChatReply](./docs/previews/ai-chat-reply.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChatReply/`
- **Sub-components:** `UserBubble`, `ReplyStream`

---

### 4. Call to Action (`Ending`)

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
