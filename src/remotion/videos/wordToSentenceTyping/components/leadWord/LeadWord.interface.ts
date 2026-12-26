export interface LeadCharState {
  char: string;
  offsetY: number;
  opacity: number;
}

export interface EllipsisDotState {
  offsetY: number;
  scale: number;
  opacity: number;
}

export interface LeadWordProps {
  chars: LeadCharState[];
  dots: EllipsisDotState[];
  inkColor: string;
  inkClipRight: number;
  sweepLeftPercent: number;
  sweepWidthPercent: number;
  sweepOpacity: number;
  sweepVisible: boolean;
}
