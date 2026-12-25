export type UseCaseTone =
  | "green"
  | "blue"
  | "red"
  | "purple"
  | "teal"
  | "amber";

export interface UseCaseItem {
  title: string;
  description: string;
  tone: UseCaseTone;
}

export interface UseCaseGridProps {
  heading: string;
  subtitle: string;
  items: UseCaseItem[];
}
