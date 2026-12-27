import type { Brand } from "@/shared/types/project";

export interface ChecklistStep {
  title: string;
  detail?: string;
  badge?: string;
}

export interface AiChecklistProps {
  brand: Brand;
  headerText: string;
  steps: ChecklistStep[];
  summaryText: string;
}
