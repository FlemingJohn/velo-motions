import type { TemplateName, VideoCategory } from "@/shared/types/template";

export interface VideoTemplateInfo {
  id: TemplateName;
  name: string;
  category: VideoCategory;
  usesProductUi: boolean;
  defaultDurationInFrames: number;
  summary: string;
  referenceVideo: string;
}

export const VIDEO_TEMPLATES: VideoTemplateInfo[] = [
  {
    id: "logo-unfold",
    name: "Logo Unfold",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 75,
    summary:
      "Brand mark settles and glides left while the product wordmark unfolds letter by letter behind it.",
    referenceVideo: "video-reference/opener/logo-unfold.mp4",
  },
  {
    id: "hero-showcase",
    name: "Hero Showcase",
    category: "Opener",
    usesProductUi: true,
    defaultDurationInFrames: 135,
    summary:
      "Logo in center, two headlines that switch smoothly, and a rising product window.",
    referenceVideo: "video-reference/opener/hero-showcase.mp4",
  },
  {
    id: "prompt-input",
    name: "Prompt Input",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 157,
    summary:
      "AI sparkle mark opens into a pill prompt box with macro typing, spinning ending wheel, and send click.",
    referenceVideo: "video-reference/opener/prompt-input.mp4",
  },
  {
    id: "word-pulse",
    name: "Word Pulse",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 135,
    summary:
      "Punchy single words cut in rapidly with a left-to-right ink sweep and soft blur transitions.",
    referenceVideo: "video-reference/opener/word-pulse.mp4",
  },
  {
    id: "word-snap",
    name: "Word Snap",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 150,
    summary:
      "Opening sentence types in, shatters into hopping blurred words, and snaps into a transformed line.",
    referenceVideo: "video-reference/opener/word-snap.mp4",
  },
  {
    id: "word-wheel",
    name: "Word Wheel",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 89,
    summary:
      "Fixed prefix sits beside a spinning vertical picker wheel that lands sharply on the final word.",
    referenceVideo: "video-reference/opener/word-wheel.mp4",
  },
  {
    id: "platform-roll",
    name: "Platform Roll",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 89,
    summary:
      "Fixed headline beside a vertical rolling column of expanding icon-badge platform pills.",
    referenceVideo: "video-reference/opener/platform-roll.mp4",
  },
  {
    id: "button-word",
    name: "Button Word",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 91,
    summary:
      "Headline builds around an inline pill button before a fast camera punch-in and cursor click.",
    referenceVideo: "video-reference/opener/button-word.mp4",
  },
  {
    id: "dual-color-title",
    name: "Dual Color Title",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 55,
    summary:
      "Lead words settle on the baseline while trailing words drop in from muted tone to crisp ink.",
    referenceVideo: "video-reference/opener/dual-color-title.mp4",
  },
  {
    id: "glow-sweep",
    name: "Glow Sweep",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 83,
    summary:
      "Soft luminous highlight crest draws the title left-to-right before sweeping cleanly away.",
    referenceVideo: "video-reference/opener/glow-sweep.mp4",
  },
  {
    id: "hook-text-pop",
    name: "Hook Text Pop",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 58,
    summary:
      "Opening words reveal briskly while trailing words pop in muted grey as the line re-centers.",
    referenceVideo: "video-reference/opener/hook-text-pop.mp4",
  },
  {
    id: "snap-expand",
    name: "Snap Expand",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 66,
    summary:
      "Oversized serif lead word snaps to headline scale as the remaining phrase expands beside it.",
    referenceVideo: "video-reference/opener/snap-expand.mp4",
  },
  {
    id: "spotlight-text-block",
    name: "Spotlight Text Block",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 79,
    summary:
      "Lead words lift into place beside a rounded spotlight pill block snapping flush to the baseline.",
    referenceVideo: "video-reference/opener/spotlight-text-block.mp4",
  },
  {
    id: "word-zipper",
    name: "Word Zipper",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 86,
    summary:
      "Uppercase words zip alternately from above and below onto one crisp tracked baseline.",
    referenceVideo: "video-reference/opener/word-zipper.mp4",
  },
  {
    id: "logo-glint",
    name: "Logo Glint",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 90,
    summary:
      "Brand lockup emerges from a soft ghost frame as a diagonal glint sheen sweeps left to right.",
    referenceVideo: "video-reference/opener/logo-glint.mp4",
  },
  {
    id: "logo-nudge",
    name: "Logo Nudge",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 88,
    summary:
      "Wordmark rises dead-center, then nudges left as the brand mark pops cleanly onto its right.",
    referenceVideo: "video-reference/opener/logo-nudge.mp4",
  },
  {
    id: "circle-intro",
    name: "Circle Intro",
    category: "Opener",
    usesProductUi: false,
    defaultDurationInFrames: 220,
    summary:
      "Circular brand emblem glides left and scales up as two crisp headline statements swap beside it.",
    referenceVideo: "video-reference/opener/circle-intro.mp4",
  },
  {
    id: "3d-ui-hover",
    name: "3D UI Hover",
    category: "Problem",
    usesProductUi: true,
    defaultDurationInFrames: 180,
    summary:
      "Dashboard tilts into 3D perspective while each card lifts off in sequence and settles back.",
    referenceVideo: "video-reference/problem/3d-ui-hover.mp4",
  },
  {
    id: "chat-bubble",
    name: "Chat Bubble",
    category: "Problem",
    usesProductUi: false,
    defaultDurationInFrames: 115,
    summary:
      "Typing indicator expands into a message bubble beside a vector avatar with timestamp and Seen label.",
    referenceVideo: "video-reference/problem/chat-bubble.mp4",
  },
  {
    id: "app-stack-fly-in",
    name: "App Stack Fly-In",
    category: "Problem",
    usesProductUi: false,
    defaultDurationInFrames: 71,
    summary:
      "Macro-zoomed typing line snaps back as three monochrome app icon tiles fly in on the right.",
    referenceVideo: "video-reference/problem/app-stack-fly-in.mp4",
  },
  {
    id: "close-the-tabs",
    name: "Close the Tabs",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 88,
    summary:
      "Crowded browser tab strip pans left as competing tabs drop away, leaving your brand tab alone.",
    referenceVideo: "video-reference/feature/close-the-tabs.mp4",
  },
  {
    id: "word-to-sentence-typing",
    name: "Word to Sentence Typing",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 86,
    summary:
      "Lead word rises with pulsing ellipsis dots, sweeps into a caret, and types out the full sentence.",
    referenceVideo: "video-reference/transition/word-to-sentence-typing.mp4",
  },
  {
    id: "single-command-line",
    name: "Single Command Line",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 48,
    summary:
      "Setup headline over one monospace shell command typing out with an underline completion sweep.",
    referenceVideo: "video-reference/feature/single-command-line.mp4",
  },
  {
    id: "agent-terminal",
    name: "Agent Terminal",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 80,
    summary:
      "Clean terminal window types a command, streams monospace output, and scrolls to the final result.",
    referenceVideo: "video-reference/feature/agent-terminal.mp4",
  },
  {
    id: "ai-checklist",
    name: "AI Checklist",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 135,
    summary:
      "Header logo with up to six connected checklist rows resolving into a centered summary statement.",
    referenceVideo: "video-reference/feature/ai-checklist.mp4",
  },
  {
    id: "vertical-label-pop-in",
    name: "Vertical Label Pop-In",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 99,
    summary:
      "Inline headline enters beside a three-pill vertical stack that pops open and collapses cleanly.",
    referenceVideo: "video-reference/feature/vertical-label-pop-in.mp4",
  },
  {
    id: "ai-chat-reply",
    name: "AI Chat Reply",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 135,
    summary:
      "User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.",
    referenceVideo: "video-reference/feature/ai-chat-reply.mp4",
  },
  {
    id: "chat-conversation",
    name: "Chat Conversation",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 220,
    summary:
      "Five depth-layered chat bubbles with vector avatars sweep along a curving rack-focus path.",
    referenceVideo: "video-reference/feature/chat-conversation.mp4",
  },
  {
    id: "feature-wall",
    name: "Feature Wall",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 105,
    summary:
      "Five-row pill wall types feature labels around your logo before zooming forward over soft blur.",
    referenceVideo: "video-reference/feature/feature-wall.mp4",
  },
  {
    id: "integration-orbit",
    name: "Integration Orbit",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 140,
    summary:
      "Ten circular integration nodes rotate along four concentric rings around your centered brand hub.",
    referenceVideo: "video-reference/feature/integration-orbit.mp4",
  },
  {
    id: "decode-drop",
    name: "Decode Drop",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 105,
    summary:
      "Shifting cipher glyphs decode into a crisp sentence, isolate one focus word, and whip-blur out.",
    referenceVideo: "video-reference/feature/decode-drop.mp4",
  },
  {
    id: "letter-snap",
    name: "Letter Snap",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 88,
    summary:
      "Scattered letters tumble into baseline alignment with a crisp vertical keystone letter drop.",
    referenceVideo: "video-reference/transition/letter-snap.mp4",
  },
  {
    id: "stat-roll",
    name: "Stat Roll",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 99,
    summary:
      "Centered claim line builds word by word while a trailing metric rolls like an odometer and locks.",
    referenceVideo: "video-reference/feature/stat-roll.mp4",
  },
  {
    id: "dial-in",
    name: "Dial In",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 105,
    summary:
      "Curved number dial spins beneath a pivoting needle, locks on target, and completes the sentence.",
    referenceVideo: "video-reference/transition/dial-in.mp4",
  },
  {
    id: "avatar-stat-line",
    name: "Avatar Stat Line",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 90,
    summary:
      "Overlapping vector avatars sit above a social-proof line that pulls back to reveal the full claim.",
    referenceVideo: "video-reference/feature/avatar-stat-line.mp4",
  },
  {
    id: "leads-fly-by",
    name: "Leads Fly By",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 105,
    summary:
      "Multi-plane shallow-DOF cloud of avatar name pills flies past a centered headline with whip-blur exit.",
    referenceVideo: "video-reference/feature/leads-fly-by.mp4",
  },
  {
    id: "roll-call",
    name: "Roll Call",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 149,
    summary:
      "Horizontal spotlight avatar carousel between a headline and gradient title collapsing into a card deck.",
    referenceVideo: "video-reference/feature/roll-call.mp4",
  },
  {
    id: "drum-roll",
    name: "Drum Roll",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 136,
    summary:
      "Split headline opens around a 3D rotating card drum that locks on the hero card and whip-blurs out.",
    referenceVideo: "video-reference/feature/drum-roll.mp4",
  },
  {
    id: "echo-word",
    name: "Echo Word",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 86,
    summary:
      "Single pill word zooms out into a repeating wall, then collapses into a loader-ring status pill.",
    referenceVideo: "video-reference/feature/echo-word.mp4",
  },
  {
    id: "notification-pop",
    name: "Notification Pop",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 135,
    summary:
      "App icon with unread badge nudges left and expands into a mobile notification banner.",
    referenceVideo: "video-reference/feature/notification-pop.mp4",
  },
  {
    id: "dock-lift",
    name: "Dock Lift",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 112,
    summary:
      "Brand app tile lifts cleanly out of a five-icon frosted dock shelf as neighbors glide together.",
    referenceVideo: "video-reference/transition/dock-lift.mp4",
  },
  {
    id: "logo-toggle",
    name: "Logo Toggle",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 103,
    summary:
      "Floating pill card with logo, name, and switch clicks on smoothly before folding away.",
    referenceVideo: "video-reference/transition/logo-toggle.mp4",
  },
  {
    id: "full-stop",
    name: "Full Stop",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 133,
    summary:
      "Input bar dot launches upward, match-cuts into a period, and reveals the statement right-to-left.",
    referenceVideo: "video-reference/transition/full-stop.mp4",
  },
  {
    id: "typed-motion-title",
    name: "Typed Motion Title",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 59,
    summary:
      "Clean single line types out letter by letter while gliding smoothly into exact center.",
    referenceVideo: "video-reference/transition/typed-motion-title.mp4",
  },
  {
    id: "loading-dots",
    name: "Loading Dots",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 152,
    summary:
      "Three minimalist circular dots pulse smoothly in a rhythmic wave on a quiet studio frame.",
    referenceVideo: "video-reference/transition/loading-dots.mp4",
  },
  {
    id: "image-ring",
    name: "Image Ring",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 103,
    summary:
      "Ten rounded vector icon tiles spin into a tight 3D circular crest beside a revealing headline.",
    referenceVideo: "video-reference/transition/image-ring.mp4",
  },
  {
    id: "text-glow-loading-state",
    name: "Text Glow Loading State",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 96,
    summary:
      "Status label glows as a soft luminous shimmer sweeps continuously left to right.",
    referenceVideo: "video-reference/feature/text-glow-loading-state.mp4",
  },
  {
    id: "switch-on",
    name: "Switch On",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 56,
    summary:
      "Settings row with logo and label flips a toggle switch on as a cursor clicks with a soft halo.",
    referenceVideo: "video-reference/feature/switch-on.mp4",
  },
  {
    id: "logo-spiral",
    name: "Logo Spiral",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 105,
    summary:
      "Ten elevated monochrome icon tiles spiral around a centered dual-tone headline.",
    referenceVideo: "video-reference/feature/logo-spiral.mp4",
  },
  {
    id: "team-wall",
    name: "Team Wall",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 89,
    summary:
      "Sixteen depth-layered vector-avatar profile cards glide softly in a diagonal masonry wall.",
    referenceVideo: "video-reference/feature/team-wall.mp4",
  },
  {
    id: "triptych-wall",
    name: "Triptych Wall",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 105,
    summary:
      "Three tall editorial panels reveal labels and split into a scrolling three-column masonry wall.",
    referenceVideo: "video-reference/feature/triptych-wall.mp4",
  },
  {
    id: "welcome-ring",
    name: "Welcome Ring",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 105,
    summary:
      "Eighteen rounded vector-avatar tiles rotate gently around a centered welcoming headline.",
    referenceVideo: "video-reference/feature/welcome-ring.mp4",
  },
  {
    id: "call-to-action",
    name: "Call to Action",
    category: "Ending",
    usesProductUi: false,
    defaultDurationInFrames: 150,
    summary: "Logo with a rounded button that a cursor moves onto and clicks.",
    referenceVideo: "video-reference/ending/call-to-action.mp4",
  },
];
