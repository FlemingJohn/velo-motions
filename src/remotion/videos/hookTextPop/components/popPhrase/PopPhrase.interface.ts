export interface PopWordState {
  text: string;
  offsetY: number;
  scale: number;
  opacity: number;
}

export interface PopPhraseProps {
  words: PopWordState[];
  hasLead: boolean;
}

export interface PopWordProps {
  text: string;
  offsetY: number;
  scale: number;
  opacity: number;
}
