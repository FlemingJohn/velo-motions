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
    id: "hero-showcase",
    name: "Hero Showcase",
    category: "Opener",
    usesProductUi: true,
    defaultDurationInFrames: 135,
    summary:
      "Logo in center, two headlines that switch smoothly, and a rising product window.",
    referenceVideo: "wevi-templates/Opener/hero-showcase.mp4",
  },
  {
    id: "3d-ui-hover",
    name: "3D UI Hover",
    category: "Problem",
    usesProductUi: true,
    defaultDurationInFrames: 180,
    summary:
      "Dashboard tilts into 3D perspective while each card lifts off in sequence and settles back.",
    referenceVideo: "wevi-templates/Problem/3d-ui-hover.mp4",
  },
  {
    id: "word-to-sentence-typing",
    name: "Word to Sentence Typing",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 86,
    summary:
      "Lead word rises with pulsing ellipsis dots, sweeps into a caret, and types out the full sentence.",
    referenceVideo: "wevi-templates/Transition/word-to-sentence-typing.mp4",
  },
  {
    id: "ai-chat-reply",
    name: "AI Chat Reply",
    category: "Feature",
    usesProductUi: false,
    defaultDurationInFrames: 135,
    summary:
      "User prompt bubble, streamed AI title and bullets, smooth scroll, and follow-up reply.",
    referenceVideo: "wevi-templates/Feature/ai-chat-reply.mp4",
  },
  {
    id: "full-stop",
    name: "Full Stop",
    category: "Transition",
    usesProductUi: false,
    defaultDurationInFrames: 133,
    summary:
      "Input bar dot launches upward, match-cuts into a period, and reveals the statement right-to-left.",
    referenceVideo: "wevi-templates/Transition/full-stop.mp4",
  },
  {
    id: "call-to-action",
    name: "Call to Action",
    category: "Ending",
    usesProductUi: false,
    defaultDurationInFrames: 150,
    summary: "Logo with a rounded button that a cursor moves onto and clicks.",
    referenceVideo: "wevi-templates/Ending/call-to-action.mp4",
  },
];
