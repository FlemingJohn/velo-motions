export interface PrefixWordState {
  word: string;
  opacity: number;
  offsetY: number;
}

export interface SentenceLineProps {
  prefixWords: PrefixWordState[];
  buttonWord: string;
  afterWord?: string;
  textColor: string;
  primaryColor: string;
  buttonOpacity: number;
  buttonScale: number;
  buttonActive: number;
  afterOpacity: number;
  rippleProgress: number;
  rippleOpacity: number;
}
