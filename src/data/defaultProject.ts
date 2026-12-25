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
