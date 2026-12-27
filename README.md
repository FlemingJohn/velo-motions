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

`FullVideo` chains these scenes into one 1080p 30fps video (`2,392 frames` / `79.7s`):

`LogoUnfold` → `HeroShowcase` → `WordWheel` → `ButtonWord` → `UiHover3D` → `CloseTheTabs` → `WordToSentenceTyping` → `AgentTerminal` → `AiChecklist` → `VerticalLabelPopIn` → `AiChatReply` → `FeatureWall` → `DecodeDrop` → `LetterSnap` → `StatRoll` → `DialIn` → `AvatarStatLine` → `EchoWord` → `NotificationPop` → `LogoToggle` → `FullStop` → `CallToAction`

---

### 1. Logo Unfold (`Opener`)

Brand mark settles dead-center, glides aside, and unfolds the product wordmark letter by letter out from behind it.

![LogoUnfold](./docs/previews/logo-unfold.gif)

- **Duration:** `75 frames` (`2.5s`)
- **Folder:** `src/remotion/videos/logoUnfold/`
- **Sub-components:** `LogoTile`, `UnfoldWordmark`

---

### 2. Hero Showcase (`Opener`)

Logo in the center, two headlines that switch smoothly, and a rising product window.

![HeroShowcase](./docs/previews/hero-showcase.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/heroShowcase/`
- **Sub-components:** `BrandHeader`, `HeadlineSwitch`, `ProductWindow`, `DashboardGrid`

---

### 3. Word Wheel (`Opener`)

Fixed prefix stays locked while a vertical picker wheel spins through words and snaps one into place.

![WordWheel](./docs/previews/word-wheel.gif)

- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/wordWheel/`
- **Sub-components:** `FixedLabel`, `WheelColumn`

---

### 4. Button Word (`Opener`)

Wide sentence introduces an inline pill button, the camera punches in tightly, and a cursor glides over and clicks it with a brand fill flood.

![ButtonWord](./docs/previews/button-word.gif)

- **Duration:** `91 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/buttonWord/`
- **Sub-components:** `SentenceLine`, `ButtonCursor`

---

### 5. 3D UI Hover (`Problem`)

Dashboard tilts into 3D perspective while each card lifts off in sequence and settles back.

![UiHover3D](./docs/previews/3d-ui-hover.gif)

- **Duration:** `180 frames` (`6.0s`)
- **Folder:** `src/remotion/videos/uiHover3D/`
- **Sub-components:** `SideNav`, `FloatingCard`, `DashboardBoard`

---

### 6. Close the Tabs (`Feature`)

Crowded browser tab strip pans left as competing tabs drop away one by one, leaving only the active brand tab.

![CloseTheTabs](./docs/previews/close-the-tabs.gif)

- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/closeTheTabs/`
- **Sub-components:** `TabStrip`, `BrowserTab`

---

### 7. Word to Sentence Typing (`Transition`)

Single lead word rises with bouncing ellipsis dots, sweeps into a caret, and expands into a typed sentence with follow-camera pan.

![WordToSentenceTyping](./docs/previews/word-to-sentence-typing.gif)

- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/wordToSentenceTyping/`
- **Sub-components:** `LeadWord`, `HighlightSweep`, `TypingSentence`

---

### 8. Agent Terminal (`Feature`)

Clean CLI window types a monospace command, streams multi-line output, and scrolls to the final lines.

![AgentTerminal](./docs/previews/agent-terminal.gif)

- **Duration:** `80 frames` (`2.7s`)
- **Folder:** `src/remotion/videos/agentTerminal/`
- **Sub-components:** `WindowChrome`, `StatusHeader`, `TerminalBody`

---

### 9. AI Checklist (`Feature`)

Logo and header anchor a connected vertical timeline of animated check rows that collapses into a centered summary.

![AiChecklist](./docs/previews/ai-checklist.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChecklist/`
- **Sub-components:** `ChecklistRow`, `ChecklistSummary`

---

### 10. Vertical Label Pop In (`Feature`)

Inline headline builds word by word while a 3-pill vertical tag stack splits open beside it, holds, and collapses back cleanly.

![VerticalLabelPopIn](./docs/previews/vertical-label-pop-in.gif)

- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/verticalLabelPopIn/`
- **Sub-components:** `HeadlineRow`, `LabelStack`

---

### 11. AI Chat Reply (`Feature`)

User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.

![AiChatReply](./docs/previews/ai-chat-reply.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChatReply/`
- **Sub-components:** `UserBubble`, `ReplyStream`

---

### 12. Feature Wall (`Feature`)

Centered brand logo anchors a 5-row staggered wall of outlined pills typing out distinct features before pushing forward.

![FeatureWall](./docs/previews/feature-wall.gif)

- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/featureWall/`
- **Sub-components:** `PillRow`, `CenterLogo`

---

### 13. Decode Drop (`Feature`)

Blurred cipher rows unscramble into a crisp sentence, isolate a single focus word, and whip-blur off screen.

![DecodeDrop](./docs/previews/decode-drop.gif)

- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/decodeDrop/`
- **Sub-components:** `ScrambleRow`, `FocusWord`

---

### 14. Letter Snap (`Transition`)

Deterministic scattered letters tumble into baseline kerning as the final keystone letter drops straight down with vertical motion blur.

![LetterSnap](./docs/previews/letter-snap.gif)

- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/letterSnap/`
- **Sub-components:** `SnapWord`, `SnapLetter`

---

### 15. Stat Roll (`Feature`)

Centered metric sentence with a vertical motion-blurred odometer rolling smoothly into the target stat.

![StatRoll](./docs/previews/stat-roll.gif)

- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/statRoll/`
- **Sub-components:** `HeadlineText`, `OdometerDigit`

---

### 16. Dial In (`Transition`)

Curved arc dial and pivoting needle sweep cleanly onto the target stat before morphing inline into the surrounding caption.

![DialIn](./docs/previews/dial-in.gif)

- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/dialIn/`
- **Sub-components:** `DialWheel`, `DialCaption`

---

### 17. Avatar Stat Line (`Feature`)

Overlapping vector avatar stack slides in alongside a bold social-proof claim line that pulls back and types out completely.

![AvatarStatLine](./docs/previews/avatar-stat-line.gif)

- **Duration:** `90 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/avatarStatLine/`
- **Sub-components:** `AvatarStack`, `StatClaim`

---

### 18. Echo Word (`Feature`)

Macro pill zooms out into a staggered repeating grid wall and collapses into a spinning-ring status pill.

![EchoWord](./docs/previews/echo-word.gif)

- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/echoWord/`
- **Sub-components:** `EchoPillGrid`, `StatusLoaderPill`

---

### 19. Notification Pop (`Feature`)

App icon tile with unread badge nudges left and expands into a full notification banner before blurring out.

![NotificationPop](./docs/previews/notification-pop.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/notificationPop/`
- **Sub-components:** `AppBadgeIcon`, `NotificationBanner`

---

### 20. Logo Toggle (`Transition`)

Floating pill card with logo tile and label clicks a toggle switch ON, holds, then folds cleanly into the logo.

![LogoToggle](./docs/previews/logo-toggle.gif)

- **Duration:** `103 frames` (`3.4s`)
- **Folder:** `src/remotion/videos/logoToggle/`
- **Sub-components:** `ToggleCard`, `ToggleSwitch`

---

### 21. Full Stop (`Transition`)

Pill-bar dot launches upward, collapses into a period anchor, and reveals the statement right-to-left from blur to sharp.

![FullStop](./docs/previews/full-stop.gif)

- **Duration:** `133 frames` (`4.4s`)
- **Folder:** `src/remotion/videos/fullStop/`
- **Sub-components:** `InputBar`, `MorphDot`, `RevealText`

---

### 22. Call to Action (`Ending`)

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
