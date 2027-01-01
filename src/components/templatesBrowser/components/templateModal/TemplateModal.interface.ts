import type { VideoTemplateInfo } from "@/remotion/registry";

export interface TemplateModalProps {
  template: VideoTemplateInfo;
  compositionId: string;
  renderCommand: string;
  sourceUrl: string;
  hasPrev: boolean;
  hasNext: boolean;
  copiedField: "command" | "id" | null;
  onCopyCommand: () => void;
  onCopyId: () => void;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}
