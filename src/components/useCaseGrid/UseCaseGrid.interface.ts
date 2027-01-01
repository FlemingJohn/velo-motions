export type UseCaseTone =
  | "green"
  | "blue"
  | "red"
  | "purple"
  | "teal"
  | "amber";

export type UseCaseVisual =
  | "opener"
  | "feature"
  | "problem"
  | "transition"
  | "chat"
  | "ending";

export interface UseCaseItem {
  title: string;
  description: string;
  tone: UseCaseTone;
  visual: UseCaseVisual;
  href: string;
}

export interface UseCaseGridProps {
  heading: string;
  subtitle: string;
  items: UseCaseItem[];
}
