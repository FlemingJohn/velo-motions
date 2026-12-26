import type { Brand } from "@/shared/types/project";

export interface AgentTerminalProps {
  brand: Brand;
  windowTitle: string;
  statusLabel: string;
  command: string;
  outputLines: string[];
}
