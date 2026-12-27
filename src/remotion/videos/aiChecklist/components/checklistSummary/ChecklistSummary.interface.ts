export interface SummaryWordState {
  word: string;
  opacity: number;
  offsetY: number;
  blurPx: number;
}

export interface ChecklistSummaryProps {
  words: SummaryWordState[];
  textColor: string;
  visible: boolean;
}
