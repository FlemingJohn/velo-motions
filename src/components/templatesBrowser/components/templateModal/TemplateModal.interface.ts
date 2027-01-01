import type { VideoTemplateInfo } from "@/remotion/registry";

export interface TemplateModalProps {
  template: VideoTemplateInfo;
  compositionId: string;
  renderCommand: string;
  copied: boolean;
  onCopy: () => void;
  onClose: () => void;
}
