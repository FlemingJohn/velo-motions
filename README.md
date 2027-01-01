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

Browse previews grouped by story role (all **1080p · 30fps** standalone Remotion compositions):

[Openers (8)](#openers-8) · [Problem Beats (2)](#problem-beats-2) · [Transitions (6)](#transitions-6) · [Feature Scenes (17)](#feature-scenes-17) · [Endings (1)](#endings-1)

---

### Openers (8)

Hook viewers in the first 2 to 5 seconds with logo reveals, typing prompt bars, and kinetic word beats.

#### 1. Logo Unfold

Brand mark settles dead-center, glides aside, and unfolds the product wordmark letter by letter out from behind it.

![LogoUnfold](./docs/previews/logo-unfold.gif)

- **ID:** `LogoUnfold`
- **Duration:** `75 frames` (`2.5s`)
- **Folder:** `src/remotion/videos/logoUnfold/`
- **Sub-components:** `LogoTile`, `UnfoldWordmark`

---

#### 2. Hero Showcase

Logo in the center, two headlines that switch smoothly, and a rising product window.

![HeroShowcase](./docs/previews/hero-showcase.gif)

- **ID:** `HeroShowcase`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/heroShowcase/`
- **Sub-components:** `BrandHeader`, `HeadlineSwitch`, `ProductWindow`, `DashboardGrid`

---

#### 3. Word Pulse

Rapid editorial single-word cuts punch in with a left-to-right gradient ink sweep over a subtly pulsing studio spotlight.

![WordPulse](./docs/previews/word-pulse.gif)

- **ID:** `WordPulse`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/wordPulse/`
- **Sub-components:** `WordStage`, `PulseWord`

---

#### 4. Word Snap

Opening sentence types in cleanly, shatters into scattered hopping words with vertical velocity blur, and snaps into a transformed sentence.

![WordSnap](./docs/previews/word-snap.gif)

- **ID:** `WordSnap`
- **Duration:** `150 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/wordSnap/`
- **Sub-components:** `TypingSentence`, `SnapWordItem`

---

#### 5. Word Wheel

Fixed prefix stays locked while a vertical picker wheel spins through words and snaps one into place.

![WordWheel](./docs/previews/word-wheel.gif)

- **ID:** `WordWheel`
- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/wordWheel/`
- **Sub-components:** `FixedLabel`, `WheelColumn`

---

#### 6. Platform Roll

Fixed left headline holds steady while an accordion-expanding column of monochrome icon pills rolls cleanly into place.

![PlatformRoll](./docs/previews/platform-roll.gif)

- **ID:** `PlatformRoll`
- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/platformRoll/`
- **Sub-components:** `PlatformColumn`, `PlatformPill`

---

#### 7. Button Word

Wide sentence introduces an inline pill button, the camera punches in tightly, and a cursor glides over and clicks it with a brand fill flood.

![ButtonWord](./docs/previews/button-word.gif)

- **ID:** `ButtonWord`
- **Duration:** `91 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/buttonWord/`
- **Sub-components:** `SentenceLine`, `ButtonCursor`

---

#### 8. Prompt Input

Sparkle mark expands into a pill prompt box with macro typing pan, an inline spinning word wheel, and a zoomed send-button cursor click.

![PromptInput](./docs/previews/prompt-input.gif)

- **ID:** `PromptInput`
- **Duration:** `157 frames` (`5.2s`)
- **Folder:** `src/remotion/videos/promptInput/`
- **Sub-components:** `SparkleMark`, `PromptBar`, `SendCursor`

---

### Problem Beats (2)

Frame the pain point clearly before introducing your solution.

#### 9. 3D UI Hover

Dashboard tilts into 3D perspective while each card lifts off in sequence and settles back.

![UiHover3D](./docs/previews/3d-ui-hover.gif)

- **ID:** `UiHover3D`
- **Duration:** `180 frames` (`6.0s`)
- **Folder:** `src/remotion/videos/uiHover3D/`
- **Sub-components:** `SideNav`, `FloatingCard`, `DashboardBoard`

---

#### 10. Chat Bubble

Compact typing-dots card blooms open beside a vector avatar to type out a full question and reveal a crisp `Seen` status.

![ChatBubble](./docs/previews/chat-bubble.gif)

- **ID:** `ChatBubble`
- **Duration:** `115 frames` (`3.8s`)
- **Folder:** `src/remotion/videos/chatBubble/`
- **Sub-components:** `MessageAvatar`, `TypingDots`

---

### Transitions (6)

Bridge story beats smoothly with kinetic text snaps, dials, docks, and toggles.

#### 11. Word to Sentence Typing

Single lead word rises with bouncing ellipsis dots, sweeps into a caret, and expands into a typed sentence with follow-camera pan.

![WordToSentenceTyping](./docs/previews/word-to-sentence-typing.gif)

- **ID:** `WordToSentenceTyping`
- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/wordToSentenceTyping/`
- **Sub-components:** `LeadWord`, `HighlightSweep`, `TypingSentence`

---

#### 12. Letter Snap

Deterministic scattered letters tumble into baseline kerning as the final keystone letter drops straight down with vertical motion blur.

![LetterSnap](./docs/previews/letter-snap.gif)

- **ID:** `LetterSnap`
- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/letterSnap/`
- **Sub-components:** `SnapWord`, `SnapLetter`

---

#### 13. Dial In

Curved arc dial and pivoting needle sweep cleanly onto the target stat before morphing inline into the surrounding caption.

![DialIn](./docs/previews/dial-in.gif)

- **ID:** `DialIn`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/dialIn/`
- **Sub-components:** `DialWheel`, `DialCaption`

---

#### 14. Dock Lift

Frosted 5-icon app dock collapses smoothly as the center brand tile lifts upward with a soft glow and optional caption.

![DockLift](./docs/previews/dock-lift.gif)

- **ID:** `DockLift`
- **Duration:** `112 frames` (`3.7s`)
- **Folder:** `src/remotion/videos/dockLift/`
- **Sub-components:** `DockShelf`, `DockTile`

---

#### 15. Logo Toggle

Floating pill card with logo tile and label clicks a toggle switch ON, holds, then folds cleanly into the logo.

![LogoToggle](./docs/previews/logo-toggle.gif)

- **ID:** `LogoToggle`
- **Duration:** `103 frames` (`3.4s`)
- **Folder:** `src/remotion/videos/logoToggle/`
- **Sub-components:** `ToggleCard`, `ToggleSwitch`

---

#### 16. Full Stop

Pill-bar dot launches upward, collapses into a period anchor, and reveals the statement right-to-left from blur to sharp.

![FullStop](./docs/previews/full-stop.gif)

- **ID:** `FullStop`
- **Duration:** `133 frames` (`4.4s`)
- **Folder:** `src/remotion/videos/fullStop/`
- **Sub-components:** `InputBar`, `MorphDot`, `RevealText`

---

### Feature Scenes (17)

Showcase AI chat flows, CLI output, integrations, metrics, and social proof.

#### 17. Close the Tabs

Crowded browser tab strip pans left as competing tabs drop away one by one, leaving only the active brand tab.

![CloseTheTabs](./docs/previews/close-the-tabs.gif)

- **ID:** `CloseTheTabs`
- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/closeTheTabs/`
- **Sub-components:** `TabStrip`, `BrowserTab`

---

#### 18. Single Command Line

Punchy setup headline with a whip-blurred monospace install command typing out inside a clean shell box and brand underline sweep.

![SingleCommandLine](./docs/previews/single-command-line.gif)

- **ID:** `SingleCommandLine`
- **Duration:** `48 frames` (`1.6s`)
- **Folder:** `src/remotion/videos/singleCommandLine/`
- **Sub-components:** `CommandHeadline`, `CommandBox`

---

#### 19. Agent Terminal

Clean CLI window types a monospace command, streams multi-line output, and scrolls to the final lines.

![AgentTerminal](./docs/previews/agent-terminal.gif)

- **ID:** `AgentTerminal`
- **Duration:** `80 frames` (`2.7s`)
- **Folder:** `src/remotion/videos/agentTerminal/`
- **Sub-components:** `WindowChrome`, `StatusHeader`, `TerminalBody`

---

#### 20. AI Checklist

Logo and header anchor a connected vertical timeline of animated check rows that collapses into a centered summary.

![AiChecklist](./docs/previews/ai-checklist.gif)

- **ID:** `AiChecklist`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChecklist/`
- **Sub-components:** `ChecklistRow`, `ChecklistSummary`

---

#### 21. Vertical Label Pop In

Inline headline builds word by word while a 3-pill vertical tag stack splits open beside it, holds, and collapses back cleanly.

![VerticalLabelPopIn](./docs/previews/vertical-label-pop-in.gif)

- **ID:** `VerticalLabelPopIn`
- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/verticalLabelPopIn/`
- **Sub-components:** `HeadlineRow`, `LabelStack`

---

#### 22. AI Chat Reply

User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.

![AiChatReply](./docs/previews/ai-chat-reply.gif)

- **ID:** `AiChatReply`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChatReply/`
- **Sub-components:** `UserBubble`, `ReplyStream`

---

#### 23. Chat Conversation

Five depth-layered chat bubbles weave along a curving S-path with rack-focus pullback, vector avatars, and brand replies.

![ChatConversation](./docs/previews/chat-conversation.gif)

- **ID:** `ChatConversation`
- **Duration:** `220 frames` (`7.3s`)
- **Folder:** `src/remotion/videos/chatConversation/`
- **Sub-components:** `MessageBubble`, `SenderAvatar`

---

#### 24. Feature Wall

Centered brand logo anchors a 5-row staggered wall of outlined pills typing out distinct features before pushing forward.

![FeatureWall](./docs/previews/feature-wall.gif)

- **ID:** `FeatureWall`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/featureWall/`
- **Sub-components:** `PillRow`, `CenterLogo`

---

#### 25. Integration Orbit

Elevated brand hub sits inside four concentric hairline orbit rings with ten upright monochrome integration nodes drifting around it.

![IntegrationOrbit](./docs/previews/integration-orbit.gif)

- **ID:** `IntegrationOrbit`
- **Duration:** `140 frames` (`4.7s`)
- **Folder:** `src/remotion/videos/integrationOrbit/`
- **Sub-components:** `OrbitRing`, `OrbitNode`, `HubTile`

---

#### 26. Decode Drop

Blurred cipher rows unscramble into a crisp sentence, isolate a single focus word, and whip-blur off screen.

![DecodeDrop](./docs/previews/decode-drop.gif)

- **ID:** `DecodeDrop`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/decodeDrop/`
- **Sub-components:** `ScrambleRow`, `FocusWord`

---

#### 27. Stat Roll

Centered metric sentence with a vertical motion-blurred odometer rolling smoothly into the target stat.

![StatRoll](./docs/previews/stat-roll.gif)

- **ID:** `StatRoll`
- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/statRoll/`
- **Sub-components:** `HeadlineText`, `OdometerDigit`

---

#### 28. Drum Roll

Split headline halves open around a 3D cylindrical rotating drum of rounded vector-avatar cards that locks on the hero card and whip-blurs right.

![DrumRoll](./docs/previews/drum-roll.gif)

- **ID:** `DrumRoll`
- **Duration:** `136 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/drumRoll/`
- **Sub-components:** `DrumCard`, `HeadlineHalf`

---

#### 29. Avatar Stat Line

Overlapping vector avatar stack slides in alongside a bold social-proof claim line that pulls back and types out completely.

![AvatarStatLine](./docs/previews/avatar-stat-line.gif)

- **ID:** `AvatarStatLine`
- **Duration:** `90 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/avatarStatLine/`
- **Sub-components:** `AvatarStack`, `StatClaim`

---

#### 30. Leads Fly By

Dead-center headline floats inside a clear lane while 18 deterministic vector-avatar pill cards stream past across four shallow-DOF parallax planes.

![LeadsFlyBy](./docs/previews/leads-fly-by.gif)

- **ID:** `LeadsFlyBy`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/leadsFlyBy/`
- **Sub-components:** `HeadlineCenter`, `LeadPill`

---

#### 31. Roll Call

Horizontal conveyor of circular vector avatars zooms through a center spotlight above a gradient-swept title before collapsing into an overlapping card deck.

![RollCall](./docs/previews/roll-call.gif)

- **ID:** `RollCall`
- **Duration:** `149 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/rollCall/`
- **Sub-components:** `AvatarCarousel`, `GradientTitle`

---

#### 32. Echo Word

Macro pill zooms out into a staggered repeating grid wall and collapses into a spinning-ring status pill.

![EchoWord](./docs/previews/echo-word.gif)

- **ID:** `EchoWord`
- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/echoWord/`
- **Sub-components:** `EchoPillGrid`, `StatusLoaderPill`

---

#### 33. Notification Pop

App icon tile with unread badge nudges left and expands into a full notification banner before blurring out.

![NotificationPop](./docs/previews/notification-pop.gif)

- **ID:** `NotificationPop`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/notificationPop/`
- **Sub-components:** `AppBadgeIcon`, `NotificationBanner`

---

### Endings (1)

Close your demo video with a crisp brand lockup and call to action.

#### 34. Call to Action

Brand lockup with a rounded button that a cursor moves onto and clicks.

![CallToAction](./docs/previews/call-to-action.gif)

- **ID:** `CallToAction`
- **Duration:** `150 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/callToAction/`
- **Sub-components:** `ActionButton`, `ClickCursor`

---

## Project Structure

```text
velo-motions/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Static landing page (/)
│   │   ├── templates/                # Static templates gallery (/templates)
│   │   ├── layout.tsx                # Fonts and Open Graph metadata
│   │   └── icon.svg                  # Geometric SVG favicon
│   ├── components/
│   │   ├── announcementBar/          # Top announcement bar
│   │   ├── navbar/                   # Sticky header navigation
│   │   ├── heroSection/              # Hero copy and prompt box
│   │   ├── toolStrip/                # Monochrome stack strip
│   │   ├── featureCards/             # Animated SVG feature grid
│   │   ├── splitShowcase/            # Timeline and code preview sections
│   │   ├── speedSection/             # Speed comparison chart
│   │   ├── useCaseGrid/              # Role cards with mini scene SVGs
│   │   ├── templatesBrowser/         # Search, filters, sort, cards, and modal
│   │   └── footer/                   # Logo, links, and MIT footer
│   ├── remotion/
│   │   ├── index.ts                  # Remotion entry point
│   │   ├── Root.tsx                  # All 34 standalone compositions
│   │   ├── registry.ts               # Scene catalog metadata and roles
│   │   └── videos/                   # One folder per motion scene
│   │       └── <sceneName>/
│   │           ├── <SceneName>.tsx
│   │           ├── <SceneName>.interface.ts
│   │           ├── <SceneName>.module.css
│   │           ├── use<SceneName>.ts
│   │           └── components/       # Isolated sub-components
│   ├── shared/
│   │   ├── components/               # BrandLogo, CursorArrow, VeloLogoMark
│   │   ├── hooks/                    # useCssVariables
│   │   └── types/                    # project.ts, template.ts, css.d.ts
│   ├── data/
│   │   ├── defaultProject.ts         # Default brand tokens and video settings
│   │   └── landingContent.ts         # Landing page copy and links
│   └── styles/
│       ├── theme.css                 # Color, font, and layout tokens
│       └── globals.css               # Base resets and global styles
├── scripts/
│   └── sync-previews.mjs             # Copies docs/previews/*.gif to public/previews/
├── docs/
│   ├── banner.svg                    # Pure SVG repository banner
│   └── previews/                     # 672x378 looping GIF previews (all 34 scenes)
├── video-reference/                  # Organized Wevi reference catalog (MP4s gitignored)
├── .github/
│   └── pull_request_template.md      # PR checklist and screenshot template
├── CONTRIBUTING.md                   # Code rules, structure, and commit format
└── remotion.config.ts                # Remotion webpack alias and render config
```

---

## Commands & Local Setup

### Prerequisites
- Node.js 20+
- npm 10+
- Google Chrome (for local Remotion rendering)

### Install & Run

```bash
git clone https://github.com/FlemingJohn/velo-motions.git
cd velo-motions
npm.cmd install
```

```bash
npm.cmd run dev        # Start the site (http://localhost:3000)
npm.cmd run build      # Sync previews and build static pages
npm.cmd run studio     # Open Remotion Studio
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
