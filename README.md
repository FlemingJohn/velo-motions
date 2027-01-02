![Velo Motions](./docs/banner.svg)

# Velo Motions

Modular 1080p product demo motion scenes for hackathons, built with **Next.js** and **Remotion**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-velo--motions.vercel.app-56a065?style=flat-square&logo=vercel&logoColor=white&labelColor=181818)](https://velo-motions.vercel.app)
[![Templates](https://img.shields.io/badge/Templates-53_Scenes-9dcd8f?style=flat-square&labelColor=181818)](https://velo-motions.vercel.app/templates)
[![Resolution](https://img.shields.io/badge/Output-1080p_30fps-56a065?style=flat-square&labelColor=181818)](#commands--local-setup)
[![Next.js](https://img.shields.io/badge/Next.js-16-f5f5f5?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=181818)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=61dafb&labelColor=181818)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=3178c6&labelColor=181818)](https://www.typescriptlang.org)
[![Remotion](https://img.shields.io/badge/Remotion-4-56a065?style=flat-square&labelColor=181818)](https://www.remotion.dev)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-9dcd8f?style=flat-square&labelColor=181818)](./CONTRIBUTING.md)
[![License](https://img.shields.io/badge/License-MIT-9ca3af?style=flat-square&labelColor=181818)](./LICENSE)

[Live Site](https://velo-motions.vercel.app) · [Templates Gallery](https://velo-motions.vercel.app/templates) · [Contributing](./CONTRIBUTING.md) · [MIT License](./LICENSE)

---

## About

**Velo Motions** turns hackathon projects into crisp, repeatable **1080p 30fps** demo video scenes without touching a timeline.

- **Browse live:** Explore all **53 standalone templates** with search, role filters, sorting, and copyable render commands at [velo-motions.vercel.app/templates](https://velo-motions.vercel.app/templates).
- **Modular by design:** Every video scene lives in its own folder with its component, sub-components, motion hook, interface, and CSS modules.
- **Brand-driven:** Change the product name, logo, colors, and copy once in `src/data/defaultProject.ts` and every scene updates together.
- **Fast static site:** Both `/` and `/templates` prerender as pure static HTML with zero video player overhead.
- **Zero clutter:** No inline CSS, no comments, simple readable names across every file.

---

## Contributor Card

Every merged pull request automatically generates a personalized **Verified Contributor Card** (`1280×720` PNG + SVG) with your GitHub avatar, handle, PR number, and shipped scene — ready for your portfolio, LinkedIn, resume, or GitHub profile `README.md`.

![Velo Motions Contributor Card](https://raw.githubusercontent.com/FlemingJohn/velo-motions/contributor-cards/cards/velo-motions-FlemingJohn-pr-1.png)

- **Posted automatically** as a thank-you comment on your merged PR with direct **PNG & SVG download links** and a copy-paste profile badge.
- **Sent by email** as a standalone downloadable PNG attachment whenever a public (non-`noreply`) email is linked to your GitHub profile or commits.
- **Get yours:** Pick any reference clip, follow [CONTRIBUTING.md](./CONTRIBUTING.md), and open a PR.

---

## Motion Previews

Browse previews grouped by story role (all **1080p · 30fps** standalone Remotion compositions, each with its own render command):

[Openers (17)](#openers-17) · [Problem Beats (3)](#problem-beats-3) · [Transitions (9)](#transitions-9) · [Feature Scenes (23)](#feature-scenes-23) · [Endings (1)](#endings-1)

---

### Openers (17)

Hook viewers in the first 2 to 5 seconds with logo reveals, typing prompt bars, and kinetic word beats.

#### 1. Logo Unfold

Brand mark settles dead-center, glides aside, and unfolds the product wordmark letter by letter out from behind it.

![LogoUnfold](./docs/previews/logo-unfold.gif)

- **ID:** `LogoUnfold`
- **Duration:** `75 frames` (`2.5s`)
- **Folder:** `src/remotion/videos/logoUnfold/`
- **Sub-components:** `LogoTile`, `UnfoldWordmark`

```bash
npm run render -- LogoUnfold out/logo-unfold.mp4
```

---

#### 2. Hero Showcase

Logo in the center, two headlines that switch smoothly, and a rising product window.

![HeroShowcase](./docs/previews/hero-showcase.gif)

- **ID:** `HeroShowcase`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/heroShowcase/`
- **Sub-components:** `BrandHeader`, `HeadlineSwitch`, `ProductWindow`, `DashboardGrid`

```bash
npm run render -- HeroShowcase out/hero-showcase.mp4
```

---

#### 3. Word Pulse

Rapid editorial single-word cuts punch in with a left-to-right gradient ink sweep over a subtly pulsing studio spotlight.

![WordPulse](./docs/previews/word-pulse.gif)

- **ID:** `WordPulse`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/wordPulse/`
- **Sub-components:** `WordStage`, `PulseWord`

```bash
npm run render -- WordPulse out/word-pulse.mp4
```

---

#### 4. Word Snap

Opening sentence types in cleanly, shatters into scattered hopping words with vertical velocity blur, and snaps into a transformed sentence.

![WordSnap](./docs/previews/word-snap.gif)

- **ID:** `WordSnap`
- **Duration:** `150 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/wordSnap/`
- **Sub-components:** `TypingSentence`, `SnapWordItem`

```bash
npm run render -- WordSnap out/word-snap.mp4
```

---

#### 5. Word Wheel

Fixed prefix stays locked while a vertical picker wheel spins through words and snaps one into place.

![WordWheel](./docs/previews/word-wheel.gif)

- **ID:** `WordWheel`
- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/wordWheel/`
- **Sub-components:** `FixedLabel`, `WheelColumn`

```bash
npm run render -- WordWheel out/word-wheel.mp4
```

---

#### 6. Platform Roll

Fixed left headline holds steady while an accordion-expanding column of monochrome icon pills rolls cleanly into place.

![PlatformRoll](./docs/previews/platform-roll.gif)

- **ID:** `PlatformRoll`
- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/platformRoll/`
- **Sub-components:** `PlatformColumn`, `PlatformPill`

```bash
npm run render -- PlatformRoll out/platform-roll.mp4
```

---

#### 7. Button Word

Wide sentence introduces an inline pill button, the camera punches in tightly, and a cursor glides over and clicks it with a brand fill flood.

![ButtonWord](./docs/previews/button-word.gif)

- **ID:** `ButtonWord`
- **Duration:** `91 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/buttonWord/`
- **Sub-components:** `SentenceLine`, `ButtonCursor`

```bash
npm run render -- ButtonWord out/button-word.mp4
```

---

#### 8. Prompt Input

Sparkle mark expands into a pill prompt box with macro typing pan, an inline spinning word wheel, and a zoomed send-button cursor click.

![PromptInput](./docs/previews/prompt-input.gif)

- **ID:** `PromptInput`
- **Duration:** `157 frames` (`5.2s`)
- **Folder:** `src/remotion/videos/promptInput/`
- **Sub-components:** `SparkleMark`, `PromptBar`, `SendCursor`

```bash
npm run render -- PromptInput out/prompt-input.mp4
```

---

#### 9. Dual Color Title

Lead words settle cleanly on the baseline while trailing words drop in from muted tone to crisp ink.

![DualColorTitle](./docs/previews/dual-color-title.gif)

- **ID:** `DualColorTitle`
- **Duration:** `55 frames` (`1.8s`)
- **Folder:** `src/remotion/videos/dualColorTitle/`
- **Sub-components:** `TitleWord`

```bash
npm run render -- DualColorTitle out/dual-color-title.mp4
```

---

#### 10. Glow Sweep

Luminous highlight crest draws the title left-to-right before sweeping cleanly away.

![GlowSweep](./docs/previews/glow-sweep.gif)

- **ID:** `GlowSweep`
- **Duration:** `83 frames` (`2.8s`)
- **Folder:** `src/remotion/videos/glowSweep/`
- **Sub-components:** `SweepText`

```bash
npm run render -- GlowSweep out/glow-sweep.mp4
```

---

#### 11. Hook Text Pop

Opening words reveal briskly while trailing words pop in muted tone as the line re-centers smoothly.

![HookTextPop](./docs/previews/hook-text-pop.gif)

- **ID:** `HookTextPop`
- **Duration:** `58 frames` (`1.9s`)
- **Folder:** `src/remotion/videos/hookTextPop/`
- **Sub-components:** `PopPhrase`

```bash
npm run render -- HookTextPop out/hook-text-pop.mp4
```

---

#### 12. Snap Expand

Oversized serif lead word snaps rapidly to headline scale as the remaining phrase expands beside it.

![SnapExpand](./docs/previews/snap-expand.gif)

- **ID:** `SnapExpand`
- **Duration:** `66 frames` (`2.2s`)
- **Folder:** `src/remotion/videos/snapExpand/`
- **Sub-components:** `ExpandLine`

```bash
npm run render -- SnapExpand out/snap-expand.mp4
```

---

#### 13. Spotlight Text Block

Lead words lift into place beside a rounded spotlight pill block snapping flush to the baseline.

![SpotlightTextBlock](./docs/previews/spotlight-text-block.gif)

- **ID:** `SpotlightTextBlock`
- **Duration:** `79 frames` (`2.6s`)
- **Folder:** `src/remotion/videos/spotlightTextBlock/`
- **Sub-components:** `HighlightPill`

```bash
npm run render -- SpotlightTextBlock out/spotlight-text-block.mp4
```

---

#### 14. Word Zipper

Uppercase words zip alternately from above and below onto one crisp tracked baseline.

![WordZipper](./docs/previews/word-zipper.gif)

- **ID:** `WordZipper`
- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/wordZipper/`
- **Sub-components:** `ZipperWord`

```bash
npm run render -- WordZipper out/word-zipper.mp4
```

---

#### 15. Logo Glint

Brand lockup emerges from a soft ghost frame as a diagonal glint sheen sweeps left to right.

![LogoGlint](./docs/previews/logo-glint.gif)

- **ID:** `LogoGlint`
- **Duration:** `90 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/logoGlint/`
- **Sub-components:** `GlintLockup`

```bash
npm run render -- LogoGlint out/logo-glint.mp4
```

---

#### 16. Logo Nudge

Wordmark rises dead-center, then nudges left as the brand mark pops cleanly onto its right.

![LogoNudge](./docs/previews/logo-nudge.gif)

- **ID:** `LogoNudge`
- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/logoNudge/`
- **Sub-components:** `NudgeLockup`

```bash
npm run render -- LogoNudge out/logo-nudge.mp4
```

---

#### 17. Circle Intro

Circular brand emblem glides left and scales up as two crisp headline statements swap beside it.

![CircleIntro](./docs/previews/circle-intro.gif)

- **ID:** `CircleIntro`
- **Duration:** `220 frames` (`7.3s`)
- **Folder:** `src/remotion/videos/circleIntro/`
- **Sub-components:** `CircleBadge`

```bash
npm run render -- CircleIntro out/circle-intro.mp4
```

---

### Problem Beats (3)

Frame the pain point clearly before introducing your solution.

#### 1. 3D UI Hover

Dashboard tilts into 3D perspective while each card lifts off in sequence and settles back.

![UiHover3D](./docs/previews/3d-ui-hover.gif)

- **ID:** `UiHover3D`
- **Duration:** `180 frames` (`6.0s`)
- **Folder:** `src/remotion/videos/uiHover3D/`
- **Sub-components:** `SideNav`, `FloatingCard`, `DashboardBoard`

```bash
npm run render -- UiHover3D out/3d-ui-hover.mp4
```

---

#### 2. Chat Bubble

Compact typing-dots card blooms open beside a vector avatar to type out a full question and reveal a crisp `Seen` status.

![ChatBubble](./docs/previews/chat-bubble.gif)

- **ID:** `ChatBubble`
- **Duration:** `115 frames` (`3.8s`)
- **Folder:** `src/remotion/videos/chatBubble/`
- **Sub-components:** `MessageAvatar`, `TypingDots`

```bash
npm run render -- ChatBubble out/chat-bubble.mp4
```

---

#### 3. App Stack Fly-In

Macro-zoomed typing line snaps back as three monochrome app icon tiles fly in on the right.

![AppStackFlyIn](./docs/previews/app-stack-fly-in.gif)

- **ID:** `AppStackFlyIn`
- **Duration:** `71 frames` (`2.4s`)
- **Folder:** `src/remotion/videos/appStackFlyIn/`
- **Sub-components:** `AppTile`

```bash
npm run render -- AppStackFlyIn out/app-stack-fly-in.mp4
```

---

### Transitions (9)

Bridge story beats smoothly with kinetic text snaps, dials, docks, and toggles.

#### 1. Word to Sentence Typing

Single lead word rises with bouncing ellipsis dots, sweeps into a caret, and expands into a typed sentence with follow-camera pan.

![WordToSentenceTyping](./docs/previews/word-to-sentence-typing.gif)

- **ID:** `WordToSentenceTyping`
- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/wordToSentenceTyping/`
- **Sub-components:** `LeadWord`, `HighlightSweep`, `TypingSentence`

```bash
npm run render -- WordToSentenceTyping out/word-to-sentence-typing.mp4
```

---

#### 2. Letter Snap

Deterministic scattered letters tumble into baseline kerning as the final keystone letter drops straight down with vertical motion blur.

![LetterSnap](./docs/previews/letter-snap.gif)

- **ID:** `LetterSnap`
- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/letterSnap/`
- **Sub-components:** `SnapWord`, `SnapLetter`

```bash
npm run render -- LetterSnap out/letter-snap.mp4
```

---

#### 3. Dial In

Curved arc dial and pivoting needle sweep cleanly onto the target stat before morphing inline into the surrounding caption.

![DialIn](./docs/previews/dial-in.gif)

- **ID:** `DialIn`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/dialIn/`
- **Sub-components:** `DialWheel`, `DialCaption`

```bash
npm run render -- DialIn out/dial-in.mp4
```

---

#### 4. Dock Lift

Frosted 5-icon app dock collapses smoothly as the center brand tile lifts upward with a soft glow and optional caption.

![DockLift](./docs/previews/dock-lift.gif)

- **ID:** `DockLift`
- **Duration:** `112 frames` (`3.7s`)
- **Folder:** `src/remotion/videos/dockLift/`
- **Sub-components:** `DockShelf`, `DockTile`

```bash
npm run render -- DockLift out/dock-lift.mp4
```

---

#### 5. Logo Toggle

Floating pill card with logo tile and label clicks a toggle switch ON, holds, then folds cleanly into the logo.

![LogoToggle](./docs/previews/logo-toggle.gif)

- **ID:** `LogoToggle`
- **Duration:** `103 frames` (`3.4s`)
- **Folder:** `src/remotion/videos/logoToggle/`
- **Sub-components:** `ToggleCard`, `ToggleSwitch`

```bash
npm run render -- LogoToggle out/logo-toggle.mp4
```

---

#### 6. Full Stop

Pill-bar dot launches upward, collapses into a period anchor, and reveals the statement right-to-left from blur to sharp.

![FullStop](./docs/previews/full-stop.gif)

- **ID:** `FullStop`
- **Duration:** `133 frames` (`4.4s`)
- **Folder:** `src/remotion/videos/fullStop/`
- **Sub-components:** `InputBar`, `MorphDot`, `RevealText`

```bash
npm run render -- FullStop out/full-stop.mp4
```

---

#### 7. Typed Motion Title

Clean single line types out letter by letter while gliding smoothly into exact center.

![TypedMotionTitle](./docs/previews/typed-motion-title.gif)

- **ID:** `TypedMotionTitle`
- **Duration:** `59 frames` (`2.0s`)
- **Folder:** `src/remotion/videos/typedMotionTitle/`
- **Sub-components:** `TypedLine`

```bash
npm run render -- TypedMotionTitle out/typed-motion-title.mp4
```

---

#### 8. Loading Dots

Three minimalist circular dots pulse smoothly in a rhythmic wave on a quiet studio frame.

![LoadingDots](./docs/previews/loading-dots.gif)

- **ID:** `LoadingDots`
- **Duration:** `152 frames` (`5.1s`)
- **Folder:** `src/remotion/videos/loadingDots/`
- **Sub-components:** `PulseDot`

```bash
npm run render -- LoadingDots out/loading-dots.mp4
```

---

#### 9. Image Ring

Ten rounded vector icon tiles spin into a tight 3D circular crest beside a revealing headline.

![ImageRing](./docs/previews/image-ring.gif)

- **ID:** `ImageRing`
- **Duration:** `103 frames` (`3.4s`)
- **Folder:** `src/remotion/videos/imageRing/`
- **Sub-components:** `RingTile`

```bash
npm run render -- ImageRing out/image-ring.mp4
```

---

### Feature Scenes (23)

Showcase AI chat flows, CLI output, integrations, metrics, and social proof.

#### 1. Close the Tabs

Crowded browser tab strip pans left as competing tabs drop away one by one, leaving only the active brand tab.

![CloseTheTabs](./docs/previews/close-the-tabs.gif)

- **ID:** `CloseTheTabs`
- **Duration:** `88 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/closeTheTabs/`
- **Sub-components:** `TabStrip`, `BrowserTab`

```bash
npm run render -- CloseTheTabs out/close-the-tabs.mp4
```

---

#### 2. Single Command Line

Punchy setup headline with a whip-blurred monospace install command typing out inside a clean shell box and brand underline sweep.

![SingleCommandLine](./docs/previews/single-command-line.gif)

- **ID:** `SingleCommandLine`
- **Duration:** `48 frames` (`1.6s`)
- **Folder:** `src/remotion/videos/singleCommandLine/`
- **Sub-components:** `CommandHeadline`, `CommandBox`

```bash
npm run render -- SingleCommandLine out/single-command-line.mp4
```

---

#### 3. Agent Terminal

Clean CLI window types a monospace command, streams multi-line output, and scrolls to the final lines.

![AgentTerminal](./docs/previews/agent-terminal.gif)

- **ID:** `AgentTerminal`
- **Duration:** `80 frames` (`2.7s`)
- **Folder:** `src/remotion/videos/agentTerminal/`
- **Sub-components:** `WindowChrome`, `StatusHeader`, `TerminalBody`

```bash
npm run render -- AgentTerminal out/agent-terminal.mp4
```

---

#### 4. AI Checklist

Logo and header anchor a connected vertical timeline of animated check rows that collapses into a centered summary.

![AiChecklist](./docs/previews/ai-checklist.gif)

- **ID:** `AiChecklist`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChecklist/`
- **Sub-components:** `ChecklistRow`, `ChecklistSummary`

```bash
npm run render -- AiChecklist out/ai-checklist.mp4
```

---

#### 5. Vertical Label Pop In

Inline headline builds word by word while a 3-pill vertical tag stack splits open beside it, holds, and collapses back cleanly.

![VerticalLabelPopIn](./docs/previews/vertical-label-pop-in.gif)

- **ID:** `VerticalLabelPopIn`
- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/verticalLabelPopIn/`
- **Sub-components:** `HeadlineRow`, `LabelStack`

```bash
npm run render -- VerticalLabelPopIn out/vertical-label-pop-in.mp4
```

---

#### 6. AI Chat Reply

User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.

![AiChatReply](./docs/previews/ai-chat-reply.gif)

- **ID:** `AiChatReply`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/aiChatReply/`
- **Sub-components:** `UserBubble`, `ReplyStream`

```bash
npm run render -- AiChatReply out/ai-chat-reply.mp4
```

---

#### 7. Chat Conversation

Five depth-layered chat bubbles weave along a curving S-path with rack-focus pullback, vector avatars, and brand replies.

![ChatConversation](./docs/previews/chat-conversation.gif)

- **ID:** `ChatConversation`
- **Duration:** `220 frames` (`7.3s`)
- **Folder:** `src/remotion/videos/chatConversation/`
- **Sub-components:** `MessageBubble`, `SenderAvatar`

```bash
npm run render -- ChatConversation out/chat-conversation.mp4
```

---

#### 8. Feature Wall

Centered brand logo anchors a 5-row staggered wall of outlined pills typing out distinct features before pushing forward.

![FeatureWall](./docs/previews/feature-wall.gif)

- **ID:** `FeatureWall`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/featureWall/`
- **Sub-components:** `PillRow`, `CenterLogo`

```bash
npm run render -- FeatureWall out/feature-wall.mp4
```

---

#### 9. Integration Orbit

Elevated brand hub sits inside four concentric hairline orbit rings with ten upright monochrome integration nodes drifting around it.

![IntegrationOrbit](./docs/previews/integration-orbit.gif)

- **ID:** `IntegrationOrbit`
- **Duration:** `140 frames` (`4.7s`)
- **Folder:** `src/remotion/videos/integrationOrbit/`
- **Sub-components:** `OrbitRing`, `OrbitNode`, `HubTile`

```bash
npm run render -- IntegrationOrbit out/integration-orbit.mp4
```

---

#### 10. Decode Drop

Blurred cipher rows unscramble into a crisp sentence, isolate a single focus word, and whip-blur off screen.

![DecodeDrop](./docs/previews/decode-drop.gif)

- **ID:** `DecodeDrop`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/decodeDrop/`
- **Sub-components:** `ScrambleRow`, `FocusWord`

```bash
npm run render -- DecodeDrop out/decode-drop.mp4
```

---

#### 11. Stat Roll

Centered metric sentence with a vertical motion-blurred odometer rolling smoothly into the target stat.

![StatRoll](./docs/previews/stat-roll.gif)

- **ID:** `StatRoll`
- **Duration:** `99 frames` (`3.3s`)
- **Folder:** `src/remotion/videos/statRoll/`
- **Sub-components:** `HeadlineText`, `OdometerDigit`

```bash
npm run render -- StatRoll out/stat-roll.mp4
```

---

#### 12. Drum Roll

Split headline halves open around a 3D cylindrical rotating drum of rounded vector-avatar cards that locks on the hero card and whip-blurs right.

![DrumRoll](./docs/previews/drum-roll.gif)

- **ID:** `DrumRoll`
- **Duration:** `136 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/drumRoll/`
- **Sub-components:** `DrumCard`, `HeadlineHalf`

```bash
npm run render -- DrumRoll out/drum-roll.mp4
```

---

#### 13. Avatar Stat Line

Overlapping vector avatar stack slides in alongside a bold social-proof claim line that pulls back and types out completely.

![AvatarStatLine](./docs/previews/avatar-stat-line.gif)

- **ID:** `AvatarStatLine`
- **Duration:** `90 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/avatarStatLine/`
- **Sub-components:** `AvatarStack`, `StatClaim`

```bash
npm run render -- AvatarStatLine out/avatar-stat-line.mp4
```

---

#### 14. Leads Fly By

Dead-center headline floats inside a clear lane while 18 deterministic vector-avatar pill cards stream past across four shallow-DOF parallax planes.

![LeadsFlyBy](./docs/previews/leads-fly-by.gif)

- **ID:** `LeadsFlyBy`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/leadsFlyBy/`
- **Sub-components:** `HeadlineCenter`, `LeadPill`

```bash
npm run render -- LeadsFlyBy out/leads-fly-by.mp4
```

---

#### 15. Roll Call

Horizontal conveyor of circular vector avatars zooms through a center spotlight above a gradient-swept title before collapsing into an overlapping card deck.

![RollCall](./docs/previews/roll-call.gif)

- **ID:** `RollCall`
- **Duration:** `149 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/rollCall/`
- **Sub-components:** `AvatarCarousel`, `GradientTitle`

```bash
npm run render -- RollCall out/roll-call.mp4
```

---

#### 16. Echo Word

Macro pill zooms out into a staggered repeating grid wall and collapses into a spinning-ring status pill.

![EchoWord](./docs/previews/echo-word.gif)

- **ID:** `EchoWord`
- **Duration:** `86 frames` (`2.9s`)
- **Folder:** `src/remotion/videos/echoWord/`
- **Sub-components:** `EchoPillGrid`, `StatusLoaderPill`

```bash
npm run render -- EchoWord out/echo-word.mp4
```

---

#### 17. Notification Pop

App icon tile with unread badge nudges left and expands into a full notification banner before blurring out.

![NotificationPop](./docs/previews/notification-pop.gif)

- **ID:** `NotificationPop`
- **Duration:** `135 frames` (`4.5s`)
- **Folder:** `src/remotion/videos/notificationPop/`
- **Sub-components:** `AppBadgeIcon`, `NotificationBanner`

```bash
npm run render -- NotificationPop out/notification-pop.mp4
```

---

#### 18. Text Glow Loading State

Status label glows as a soft luminous shimmer sweeps continuously left to right.

![TextGlowLoadingState](./docs/previews/text-glow-loading-state.gif)

- **ID:** `TextGlowLoadingState`
- **Duration:** `96 frames` (`3.2s`)
- **Folder:** `src/remotion/videos/textGlowLoadingState/`
- **Sub-components:** `GlowStatus`

```bash
npm run render -- TextGlowLoadingState out/text-glow-loading-state.mp4
```

---

#### 19. Switch On

Settings row with logo and label flips a toggle switch on as a cursor clicks with a soft halo.

![SwitchOn](./docs/previews/switch-on.gif)

- **ID:** `SwitchOn`
- **Duration:** `56 frames` (`1.9s`)
- **Folder:** `src/remotion/videos/switchOn/`
- **Sub-components:** `TogglePill`

```bash
npm run render -- SwitchOn out/switch-on.mp4
```

---

#### 20. Logo Spiral

Ten elevated monochrome icon tiles spiral around a centered dual-tone headline.

![LogoSpiral](./docs/previews/logo-spiral.gif)

- **ID:** `LogoSpiral`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/logoSpiral/`
- **Sub-components:** `SpiralTile`

```bash
npm run render -- LogoSpiral out/logo-spiral.mp4
```

---

#### 21. Team Wall

Sixteen depth-layered vector-avatar profile cards glide softly in a diagonal masonry wall.

![TeamWall](./docs/previews/team-wall.gif)

- **ID:** `TeamWall`
- **Duration:** `89 frames` (`3.0s`)
- **Folder:** `src/remotion/videos/teamWall/`
- **Sub-components:** `MemberCard`

```bash
npm run render -- TeamWall out/team-wall.mp4
```

---

#### 22. Triptych Wall

Three tall editorial panels reveal labels and split into a scrolling three-column masonry wall.

![TriptychWall](./docs/previews/triptych-wall.gif)

- **ID:** `TriptychWall`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/triptychWall/`
- **Sub-components:** `WallPanel`

```bash
npm run render -- TriptychWall out/triptych-wall.mp4
```

---

#### 23. Welcome Ring

Eighteen rounded vector-avatar tiles rotate gently around a centered welcoming headline.

![WelcomeRing](./docs/previews/welcome-ring.gif)

- **ID:** `WelcomeRing`
- **Duration:** `105 frames` (`3.5s`)
- **Folder:** `src/remotion/videos/welcomeRing/`
- **Sub-components:** `AvatarTile`

```bash
npm run render -- WelcomeRing out/welcome-ring.mp4
```

---

### Endings (1)

Close your demo video with a crisp brand lockup and call to action.

#### 1. Call to Action

Brand lockup with a rounded button that a cursor moves onto and clicks.

![CallToAction](./docs/previews/call-to-action.gif)

- **ID:** `CallToAction`
- **Duration:** `150 frames` (`5.0s`)
- **Folder:** `src/remotion/videos/callToAction/`
- **Sub-components:** `ActionButton`, `ClickCursor`

```bash
npm run render -- CallToAction out/call-to-action.mp4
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
