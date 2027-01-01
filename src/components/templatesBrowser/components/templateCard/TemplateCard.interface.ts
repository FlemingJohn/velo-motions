import type { VideoTemplateInfo } from "@/remotion/registry";

export interface TemplateCardProps {
  template: VideoTemplateInfo;
  onSelect: (template: VideoTemplateInfo) => void;
}
