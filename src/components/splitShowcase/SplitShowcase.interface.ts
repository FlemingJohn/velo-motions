export interface ShowcasePoint {
  title: string;
  detail: string;
}

export interface SplitShowcaseProps {
  id: string;
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  points: ShowcasePoint[];
  visualKind: "timeline" | "code";
  flipped: boolean;
}
