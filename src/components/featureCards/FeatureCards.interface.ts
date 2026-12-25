export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  visual: "bars" | "dots" | "globe";
}

export interface FeatureCardsProps {
  heading: string;
  items: FeatureCardItem[];
}
