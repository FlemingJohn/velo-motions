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

`FullVideo` chains the active scenes below into one 1080p 30fps sequence (`420 frames` / `14s`):

| Composition | Role | Duration | Folder | Sub-components | Reference |
| --- | --- | --- | --- | --- | --- |
| `HeroShowcase` | Opener | `135 frames` (`4.5s`) | `src/remotion/videos/heroShowcase/` | `BrandHeader`, `HeadlineSwitch`, `ProductWindow`, `DashboardGrid` | `wevi-templates/Opener/hero-showcase.mp4` |
| `AiChatReply` | Feature | `135 frames` (`4.5s`) | `src/remotion/videos/aiChatReply/` | `UserBubble`, `ReplyStream` | `wevi-templates/Feature/ai-chat-reply.mp4` |
| `CallToAction` | Ending | `150 frames` (`5.0s`) | `src/remotion/videos/callToAction/` | `ActionButton`, `ClickCursor` | `wevi-templates/Ending/call-to-action.mp4` |

## Structure

- `src/app/` — Landing page (`/`), fast with no video player loaded
- `src/styles/` — Theme tokens (`theme.css`) and base styles (`globals.css`)
- `src/data/` — Landing copy and default Remotion project data
- `src/shared/` — Code reused by 2+ folders (`BrandLogo`, `CursorArrow`, `useCssVariables`, project types)
- `src/components/` — Landing page sections, each grouped with its own `.tsx`, `.module.css`, and `.interface.ts`
- `src/remotion/videos/` — Modular Remotion videos, each with its own sub-components, hook, interface, and CSS modules
