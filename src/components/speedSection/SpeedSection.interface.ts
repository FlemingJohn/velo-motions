export interface SpeedPoint {
  title: string;
  detail: string;
}

export interface SpeedSectionProps {
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  statValue: string;
  statLabel: string;
  points: SpeedPoint[];
}
