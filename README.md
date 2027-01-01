![Velo Motions](./docs/banner.svg)

# Velo Motions

Modular 1080p product demo motion scenes for hackathons, built with **Next.js** and **Remotion**.

[Live Site](https://velo-motions.vercel.app) · [Templates Gallery](https://velo-motions.vercel.app/templates) · [Contributing](./CONTRIBUTING.md) · [MIT License](./LICENSE)

`remotion` · `nextjs` · `react` · `typescript` · `motion-graphics` · `product-demo` · `hackathon` · `MIT`

---

## About

**Velo Motions** turns hackathon projects into crisp, repeatable **1080p 30fps** demo video scenes without touching a timeline.

- **Browse live:** Explore all **34 standalone templates** with search, role filters, sorting, and copyable render commands at [velo-motions.vercel.app/templates](https://velo-motions.vercel.app/templates).
- **Modular by design:** Every video scene lives in its own folder with its component, sub-components, motion hook, interface, and CSS modules.
- **Brand-driven:** Change the product name, logo, colors, and copy once in `src/data/defaultProject.ts` and every scene updates together.
- **Fast static site:** Both `/` and `/templates` prerender as pure static HTML with zero video player overhead.
- **Zero clutter:** No inline CSS, no comments, simple readable names across every file.

---

## Motion Previews

All **34 standalone 1080p 30fps scenes** registered in `src/remotion/Root.tsx`:

`LogoUnfold` → `HeroShowcase` → `WordPulse` → `WordSnap` → `WordWheel` → `PlatformRoll` → `ButtonWord` → `PromptInput` → `UiHover3D` → `ChatBubble` → `CloseTheTabs` → `WordToSentenceTyping` → `SingleCommandLine` → `AgentTerminal` → `AiChecklist` → `VerticalLabelPopIn` → `AiChatReply` → `ChatConversation` → `FeatureWall` → `IntegrationOrbit` → `DecodeDrop` → `LetterSnap` → `StatRoll` → `DrumRoll` → `DialIn` → `AvatarStatLine` → `LeadsFlyBy` → `RollCall` → `EchoWord` → `NotificationPop` → `DockLift` → `LogoToggle` → `FullStop` → `CallToAction`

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

### 3. Word Pulse (`Opener`)

Rapid editorial single-word cuts punch in with a left-to-right gradient ink sweep over a subtly pulsing studio spotlight.

![WordPulse](./docs/previews/word-pulse.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/wordPulse/`
- **Sub-components:** `WordStage`, `PulseWord`

---

### 4. Word Snap (`Opener`)

Opening sentence types in cleanly, shatters into scattered hopping words with vertical velocity blur, and snaps into a transformed sentence.

![WordSnap](./docs/previews/word-snap.gif)

- **Duration:** `150 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/wordSnap/`
- **Sub-components:** `TypingSentence`, `SnapWordItem`

---

### 5. Word Wheel (`Opener`)

Fixed prefix stays locked while a vertical picker wheel spins through words and snaps one into place.

![WordWheel](./docs/previews/word-wheel.gif)

- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/wordWheel/`
- **Sub-components:** `FixedLabel`, `WheelColumn`

---

### 6. Platform Roll (`Opener`)

Fixed left headline holds steady while an accordion-expanding column of monochrome icon pills rolls cleanly into place.

![PlatformRoll](./docs/previews/platform-roll.gif)

- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/platformRoll/`
- **Sub-components:** `PlatformColumn`, `PlatformPill`

---

### 7. Button Word (`Opener`)

Wide sentence introduces an inline pill button, the camera punches in tightly, and a cursor glides over and clicks it with a brand fill flood.

![ButtonWord](./docs/previews/button-word.gif)

- **Duration:** `91 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/buttonWord/`
- **Sub-components:** `SentenceLine`, `ButtonCursor`

---

### 8. Prompt Input (`Opener`)

Sparkle mark expands into a pill prompt box with macro typing pan, an inline spinning word wheel, and a zoomed send-button cursor click.

![PromptInput](./docs/previews/prompt-input.gif)

- **Duration:** `157 frames` (`5.2s`)
- **Folder:** `src/remotion/videos/promptInput/`
- **Sub-components:** `SparkleMark`, `PromptBar`, `SendCursor`

---

### 9. 3D UI Hover (`Problem`)

Dashboard tilts into 3D perspective while each card lifts off in sequence and settles back.

![UiHover3D](./docs/previews/3d-ui-hover.gif)

- **Duration:** `180 frames` (`6.0s`)
- **Folder:** `src/remotion/videos/uiHover3D/`
- **Sub-components:** `SideNav`, `FloatingCard`, `DashboardBoard`

---

### 10. Chat Bubble (`Problem`)

Compact typing-dots card blooms open beside a vector avatar to type out a full question and reveal a crisp `Seen` status.

![ChatBubble](./docs/previews/chat-bubble.gif)

- **Duration:** `115 frames` (`3.8s`)
- **Folder:** `src/remotion/videos/chatBubble/`
- **Sub-components:** `MessageAvatar`, `TypingDots`

---

### 11. Close the Tabs (`Feature`)

Crowded browser tab strip pans left as competing tabs drop away one by one, leaving only the active brand tab.

![CloseTheTabs](./docs/previews/close-the-tabs.gif)

- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/closeTheTabs/`
- **Sub-components:** `TabStrip`, `BrowserTab`

---

### 12. Word to Sentence Typing (`Transition`)

Single lead word rises with bouncing ellipsis dots, sweeps into a caret, and expands into a typed sentence with follow-camera pan.

![WordToSentenceTyping](./docs/previews/word-to-sentence-typing.gif)

- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/wordToSentenceTyping/`
- **Sub-components:** `LeadWord`, `HighlightSweep`, `TypingSentence`

---

### 13. Single Command Line (`Feature`)

Punchy setup headline with a whip-blurred monospace install command typing out inside a clean shell box and brand underline sweep.

![SingleCommandLine](./docs/previews/single-command-line.gif)

- **Duration:** `48 frames` (`1.6s`)
- **Folder:** `src/remotion/videos/singleCommandLine/`
- **Sub-components:** `CommandHeadline`, `CommandBox`

---

### 14. Agent Terminal (`Feature`)

Clean CLI window types a monospace command, streams multi-line output, and scrolls to the final lines.

![AgentTerminal](./docs/previews/agent-terminal.gif)

- **Duration:** `80 frames` (`2.7s`)
- **Folder:** `src/remotion/videos/agentTerminal/`
- **Sub-components:** `WindowChrome`, `StatusHeader`, `TerminalBody`

---

### 15. AI Checklist (`Feature`)

Logo and header anchor a connected vertical timeline of animated check rows that collapses into a centered summary.

![AiChecklist](./docs/previews/ai-checklist.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChecklist/`
- **Sub-components:** `ChecklistRow`, `ChecklistSummary`

---

### 16. Vertical Label Pop In (`Feature`)

Inline headline builds word by word while a 3-pill vertical tag stack splits open beside it, holds, and collapses back cleanly.

![VerticalLabelPopIn](./docs/previews/vertical-label-pop-in.gif)

- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/verticalLabelPopIn/`
- **Sub-components:** `HeadlineRow`, `LabelStack`

---

### 17. AI Chat Reply (`Feature`)

User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.

![AiChatReply](./docs/previews/ai-chat-reply.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChatReply/`
- **Sub-components:** `UserBubble`, `ReplyStream`

---

### 18. Chat Conversation (`Feature`)

Five depth-layered chat bubbles weave along a curving S-path with rack-focus pullback, vector avatars, and brand replies.

![ChatConversation](./docs/previews/chat-conversation.gif)

- **Duration:** `220 frames` (`7.3s`)
- **Folder:** `src/remotion/videos/chatConversation/`
- **Sub-components:** `MessageBubble`, `SenderAvatar`

---

### 19. Feature Wall (`Feature`)

Centered brand logo anchors a 5-row staggered wall of outlined pills typing out distinct features before pushing forward.

![FeatureWall](./docs/previews/feature-wall.gif)

- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/featureWall/`
- **Sub-components:** `PillRow`, `CenterLogo`

---

### 20. Integration Orbit (`Feature`)

Elevated brand hub sits inside four concentric hairline orbit rings with ten upright monochrome integration nodes drifting around it.

![IntegrationOrbit](./docs/previews/integration-orbit.gif)

- **Duration:** `140 frames` (`4.7s`)
- **Folder:** `src/remotion/videos/integrationOrbit/`
- **Sub-components:** `OrbitRing`, `OrbitNode`, `HubTile`

---

### 21. Decode Drop (`Feature`)

Blurred cipher rows unscramble into a crisp sentence, isolate a single focus word, and whip-blur off screen.

![DecodeDrop](./docs/previews/decode-drop.gif)

- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/decodeDrop/`
- **Sub-components:** `ScrambleRow`, `FocusWord`

---

### 22. Letter Snap (`Transition`)

Deterministic scattered letters tumble into baseline kerning as the final keystone letter drops straight down with vertical motion blur.

![LetterSnap](./docs/previews/letter-snap.gif)

- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/letterSnap/`
- **Sub-components:** `SnapWord`, `SnapLetter`

---

### 23. Stat Roll (`Feature`)

Centered metric sentence with a vertical motion-blurred odometer rolling smoothly into the target stat.

![StatRoll](./docs/previews/stat-roll.gif)

- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/statRoll/`
- **Sub-components:** `HeadlineText`, `OdometerDigit`

---

### 24. Drum Roll (`Feature`)

Split headline halves open around a 3D cylindrical rotating drum of rounded vector-avatar cards that locks on the hero card and whip-blurs right.

![DrumRoll](./docs/previews/drum-roll.gif)

- **Duration:** `136 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/drumRoll/`
- **Sub-components:** `DrumCard`, `HeadlineHalf`

---

### 25. Dial In (`Transition`)

Curved arc dial and pivoting needle sweep cleanly onto the target stat before morphing inline into the surrounding caption.

![DialIn](./docs/previews/dial-in.gif)

- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/dialIn/`
- **Sub-components:** `DialWheel`, `DialCaption`

---

### 26. Avatar Stat Line (`Feature`)

Overlapping vector avatar stack slides in alongside a bold social-proof claim line that pulls back and types out completely.

![AvatarStatLine](./docs/previews/avatar-stat-line.gif)

- **Duration:** `90 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/avatarStatLine/`
- **Sub-components:** `AvatarStack`, `StatClaim`

---

### 27. Leads Fly By (`Feature`)

Dead-center headline floats inside a clear lane while 18 deterministic vector-avatar pill cards stream past across four shallow-DOF parallax planes.

![LeadsFlyBy](./docs/previews/leads-fly-by.gif)

- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/leadsFlyBy/`
- **Sub-components:** `HeadlineCenter`, `LeadPill`

---

### 28. Roll Call (`Feature`)

Horizontal conveyor of circular vector avatars zooms through a center spotlight above a gradient-swept title before collapsing into an overlapping card deck.

![RollCall](./docs/previews/roll-call.gif)

- **Duration:** `149 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/rollCall/`
- **Sub-components:** `AvatarCarousel`, `GradientTitle`

---

### 29. Echo Word (`Feature`)

Macro pill zooms out into a staggered repeating grid wall and collapses into a spinning-ring status pill.

![EchoWord](./docs/previews/echo-word.gif)

- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/echoWord/`
- **Sub-components:** `EchoPillGrid`, `StatusLoaderPill`

---

### 30. Notification Pop (`Feature`)

App icon tile with unread badge nudges left and expands into a full notification banner before blurring out.

![NotificationPop](./docs/previews/notification-pop.gif)

- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/notificationPop/`
- **Sub-components:** `AppBadgeIcon`, `NotificationBanner`

---

### 31. Dock Lift (`Transition`)

Frosted 5-icon app dock collapses smoothly as the center brand tile lifts upward with a soft glow and optional caption.

![DockLift](./docs/previews/dock-lift.gif)

- **Duration:** `112 frames` (`3.7s`)
- **Folder:** `src/remotion/videos/dockLift/`
- **Sub-components:** `DockShelf`, `DockTile`

---

### 32. Logo Toggle (`Transition`)

Floating pill card with logo tile and label clicks a toggle switch ON, holds, then folds cleanly into the logo.

![LogoToggle](./docs/previews/logo-toggle.gif)

- **Duration:** `103 frames` (`3.4s`)
- **Folder:** `src/remotion/videos/logoToggle/`
- **Sub-components:** `ToggleCard`, `ToggleSwitch`

---

### 33. Full Stop (`Transition`)

Pill-bar dot launches upward, collapses into a period anchor, and reveals the statement right-to-left from blur to sharp.

![FullStop](./docs/previews/full-stop.gif)

- **Duration:** `133 frames` (`4.4s`)
- **Folder:** `src/remotion/videos/fullStop/`
- **Sub-components:** `InputBar`, `MorphDot`, `RevealText`

---

### 34. Call to Action (`Ending`)

Brand lockup with a rounded button that a cursor moves onto and clicks.

![CallToAction](./docs/previews/call-to-action.gif)

- **Duration:** `150 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/callToAction/`
- **Sub-components:** `ActionButton`, `ClickCursor`

---

## Project Structure

- `src/app/` — Static landing page (`/`), templates gallery (`/templates`), and geometric SVG favicon (`icon.svg`)
- `src/styles/` — Theme tokens (`theme.css`) and base styles (`globals.css`)
- `src/data/` — Landing copy and default brand data (`defaultBrand`)
- `src/shared/` — Code reused by 2+ folders (`BrandLogo`, `VeloLogoMark`, `CursorArrow`, `useCssVariables`, project types)
- `src/components/` — Landing page and `/templates` UI sections, each grouped with its own `.tsx`, `.module.css`, and `.interface.ts`
- `src/remotion/videos/` — Modular Remotion videos, each with its own sub-components, hook, interface, and CSS modules
- `docs/` — SVG banner and animated GIF previews
- `video-reference/` — Organized Wevi reference library (`INDEX.md`, `catalog.json`, and clips by role)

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
npm.cmd run render -- <CompositionId> out/<name>.mp4  # Export any scene (1080p, 30fps)
npm.cmd run typecheck  # Check TypeScript types
```

*(On macOS / Linux, use `npm` instead of `npm.cmd`.)*

---

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for code rules, folder structure, commit format, and the pull request checklist.

---

## License

Released under the [MIT License](./LICENSE).
