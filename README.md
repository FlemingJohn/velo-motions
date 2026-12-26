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

## Motion Components

`FullVideo` chains the active scenes below into one 1080p 30fps sequence (`600 frames` / `20s`):

| Preview | Composition | Role | Duration | Folder | Sub-components |
| --- | --- | --- | --- | --- | --- |
| ![HeroShowcase](./docs/previews/hero-showcase.gif) | `HeroShowcase` | Opener | `135 frames` (`4.5s`) | `src/remotion/videos/heroShowcase/` | `BrandHeader`, `HeadlineSwitch`, `ProductWindow`, `DashboardGrid` |
| ![UiHover3D](./docs/previews/3d-ui-hover.gif) | `UiHover3D` | Problem | `180 frames` (`6.0s`) | `src/remotion/videos/uiHover3D/` | `SideNav`, `FloatingCard`, `DashboardBoard` |
| ![AiChatReply](./docs/previews/ai-chat-reply.gif) | `AiChatReply` | Feature | `135 frames` (`4.5s`) | `src/remotion/videos/aiChatReply/` | `UserBubble`, `ReplyStream` |
| ![CallToAction](./docs/previews/call-to-action.gif) | `CallToAction` | Ending | `150 frames` (`5.0s`) | `src/remotion/videos/callToAction/` | `ActionButton`, `ClickCursor` |

## Structure

- `src/app/` — Landing page (`/`), fast with no video player loaded
- `src/styles/` — Theme tokens (`theme.css`) and base styles (`globals.css`)
- `src/data/` — Landing copy and default Remotion project data
- `src/shared/` — Code reused by 2+ folders (`BrandLogo`, `CursorArrow`, `useCssVariables`, project types)
- `src/components/` — Landing page sections, each grouped with its own `.tsx`, `.module.css`, and `.interface.ts`
- `src/remotion/videos/` — Modular Remotion videos, each with its own sub-components, hook, interface, and CSS modules
