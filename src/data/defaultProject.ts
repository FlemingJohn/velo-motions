import type { VideoProject, VideoScene } from "@/shared/types/project";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;

export const defaultProject: VideoProject = {
  fps: VIDEO_FPS,
  width: VIDEO_WIDTH,
  height: VIDEO_HEIGHT,
  brand: {
    productName: "Velo Motions",
    tagline: "Fast, smooth hackathon demo videos.",
    primaryColor: "#3e7e4a",
    accentColor: "#9dcd8f",
    backgroundColor: "#eef2f6",
    cardColor: "#ffffff",
    textColor: "#0f172a",
    secondaryTextColor: "#475569",
  },
  scenes: [
    {
      id: "logo-unfold-scene",
      templateName: "logo-unfold",
      durationInFrames: 75,
      data: {
        wordmark: "Velo Motions",
      },
    },
    {
      id: "opening-scene",
      templateName: "hero-showcase",
      durationInFrames: 135,
      data: {
        firstHeadline: "Turn any hackathon project into motion.",
        secondHeadline: "Ship a launch video in minutes.",
      },
    },
    {
      id: "word-pulse-scene",
      templateName: "word-pulse",
      durationInFrames: 135,
      data: {
        words: ["Build", "faster", "launch", "sharper", "today"],
      },
    },
    {
      id: "word-wheel-scene",
      templateName: "word-wheel",
      durationInFrames: 89,
      data: {
        fixedPrefix: "Built for",
        words: [
          "founders",
          "designers",
          "engineers",
          "creators",
          "storytellers",
          "launchers",
          "teams",
          "builders",
          "marketers",
          "everyone",
        ],
      },
    },
    {
      id: "button-word-scene",
      templateName: "button-word",
      durationInFrames: 91,
      data: {
        beforeWord: "Make every launch",
        buttonWord: "ship",
        afterWord: "faster",
      },
    },
    {
      id: "problem-scene",
      templateName: "3d-ui-hover",
      durationInFrames: 180,
      data: {
        windowLabel: "Velo Motions Workspace",
      },
    },
    {
      id: "close-the-tabs-scene",
      templateName: "close-the-tabs",
      durationInFrames: 88,
      data: {
        activeTabLabel: "Velo Motions",
        otherTabs: ["Docs", "Slack", "Figma", "Notion", "Linear", "Drive"],
      },
    },
    {
      id: "word-to-sentence-scene",
      templateName: "word-to-sentence-typing",
      durationInFrames: 86,
      data: {
        leadWord: "Ideas",
        fullSentence: "Ideas turn into motion",
      },
    },
    {
      id: "single-command-line-scene",
      templateName: "single-command-line",
      durationInFrames: 48,
      data: {
        headline: "Start in one line",
        command: "npx i -g @velo-motions/cli",
      },
    },
    {
      id: "agent-terminal-scene",
      templateName: "agent-terminal",
      durationInFrames: 80,
      data: {
        windowTitle: "Agent CLI",
        statusLabel: "Running task",
        command: "velo build --scenes all --optimize",
        outputLines: [
          "Analyzing brand tokens and story beats...",
          "Generating kinetic motion timeline for 10 scenes.",
          "",
          "Compiled HeroShowcase and WordWheel.",
          "",
          "Streaming AgentTerminal and AiChatReply.",
          "",
          "Verified contrast, timing, and layout across 1,222 frames.",
          "Ready to render 1920x1080 MP4.",
        ],
      },
    },
    {
      id: "ai-checklist-scene",
      templateName: "ai-checklist",
      durationInFrames: 135,
      data: {
        headerText: "Shipping your launch video automatically.",
        steps: [
          {
            title: "Extract brand tokens",
            detail: "Style guide -> Palette & type",
            badge: "Done",
          },
          {
            title: "Structure story beats",
            detail: "Script -> 26 paced scenes",
            badge: "Done",
          },
          {
            title: "Choreograph motion",
            detail: "Keyframes -> Spring easing",
            badge: "Done",
          },
          {
            title: "Sync typography",
            detail: "Headlines -> Exact baselines",
            badge: "Done",
          },
          {
            title: "Verify visual layout",
            detail: "Frames -> Zero clipping",
            badge: "Done",
          },
          {
            title: "Export launch cut",
            detail: "1080p MP4 -> Ready to share",
            badge: "Ready",
          },
        ],
        summaryText:
          "From rough brief to polished motion, every step runs end to end.",
      },
    },
    {
      id: "vertical-label-pop-in-scene",
      templateName: "vertical-label-pop-in",
      durationInFrames: 99,
      data: {
        headline: "Ship motion that feels",
        labels: ["Fast", "Branded", "Ready"],
      },
    },
    {
      id: "chat-feature-scene",
      templateName: "ai-chat-reply",
      durationInFrames: 135,
      data: {
        userPrompt: "Turn my hackathon app into a crisp demo video.",
        replyTitle: "Building your launch sequence:",
        bullets: [
          "Match your logo and brand colors",
          "Pick opener, feature, and ending scenes",
          "Render smooth 30fps Remotion motion",
          "Export sharp 1080p MP4 for judges",
        ],
        closingLine: "Your demo video is ready to play.",
        followUpMessage: "Awesome, ship it now.",
      },
    },
    {
      id: "chat-conversation-scene",
      templateName: "chat-conversation",
      durationInFrames: 220,
      data: {
        messages: [
          {
            sender: "Maya",
            text: "We need a crisp demo video before pitching judges tomorrow morning.",
            isBrand: false,
          },
          {
            sender: "Velo Motions",
            text: "Paste your product link — I'll pull your brand palette and build the story arc.",
            isBrand: true,
          },
          {
            sender: "Maya",
            text: "Can it match our typography and pace without manual keyframes?",
            isBrand: false,
          },
          {
            sender: "Velo Motions",
            text: "Every scene uses clean easing, live preview, and balanced 30fps timing.",
            isBrand: true,
          },
          {
            sender: "Velo Motions",
            text: "Your 1080p launch cut is ready to export.",
            isBrand: true,
          },
        ],
      },
    },
    {
      id: "feature-wall-scene",
      templateName: "feature-wall",
      durationInFrames: 105,
      data: {
        features: [
          "Brand tokens",
          "Story beats",
          "Kinetic type",
          "Auto pacing",
          "Scene timing",
          "Zero keyframes",
          "Crisp easing",
          "Live preview",
          "Cloud render",
          "1080p MP4",
          "Team review",
          "One-click export",
        ],
      },
    },
    {
      id: "decode-drop-scene",
      templateName: "decode-drop",
      durationInFrames: 105,
      data: {
        sentence: "Turn product ideas into launch videos fast",
        focusWord: "launch",
      },
    },
    {
      id: "letter-snap-scene",
      templateName: "letter-snap",
      durationInFrames: 88,
      data: {
        word: "momentum",
        caption: "Every frame locked into place.",
      },
    },
    {
      id: "stat-roll-scene",
      templateName: "stat-roll",
      durationInFrames: 99,
      data: {
        prefixText: "Cut demo prep time by",
        targetValue: 75,
        suffix: "%",
      },
    },
    {
      id: "dial-in-scene",
      templateName: "dial-in",
      durationInFrames: 105,
      data: {
        targetValue: 10,
        unit: "x",
        prefixText: "Ship",
        suffixText: "faster launch videos",
      },
    },
    {
      id: "avatar-stat-line-scene",
      templateName: "avatar-stat-line",
      durationInFrames: 90,
      data: {
        statLine: "10,000+ teams ship launch videos faster",
        avatarCount: 4,
      },
    },
    {
      id: "echo-word-scene",
      templateName: "echo-word",
      durationInFrames: 86,
      data: {
        echoWord: "Launch",
        finalLabel: "Ready to ship",
      },
    },
    {
      id: "notification-pop-scene",
      templateName: "notification-pop",
      durationInFrames: 135,
      data: {
        badgeCount: 3,
        title: "Launch video ready to ship",
        body: "All 26 scenes rendered at 1080p.\nBrand colors and pacing verified.\nReady to share with your team.",
        timeLabel: "Now",
      },
    },
    {
      id: "dock-lift-scene",
      templateName: "dock-lift",
      durationInFrames: 112,
      data: {
        caption: "Front and center in every workflow.",
      },
    },
    {
      id: "logo-toggle-scene",
      templateName: "logo-toggle",
      durationInFrames: 103,
      data: {
        label: "Velo Motions",
      },
    },
    {
      id: "full-stop-scene",
      templateName: "full-stop",
      durationInFrames: 133,
      data: {
        text: "Every frame ends with clarity.",
      },
    },
    {
      id: "ending-scene",
      templateName: "call-to-action",
      durationInFrames: 150,
      data: {
        buttonLabel: "Launch Velo Motions",
        bottomText: "Built with Remotion",
      },
    },
  ],
};

export function countProjectFrames(scenes: VideoScene[]): number {
  return scenes.reduce((sum, scene) => sum + scene.durationInFrames, 0);
}
