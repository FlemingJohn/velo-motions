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
      id: "opening-scene",
      templateName: "hero-showcase",
      durationInFrames: 135,
      data: {
        firstHeadline: "Turn any hackathon project into motion.",
        secondHeadline: "Ship a launch video in minutes.",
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
      id: "word-to-sentence-scene",
      templateName: "word-to-sentence-typing",
      durationInFrames: 86,
      data: {
        leadWord: "Ideas",
        fullSentence: "Ideas turn into motion",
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
