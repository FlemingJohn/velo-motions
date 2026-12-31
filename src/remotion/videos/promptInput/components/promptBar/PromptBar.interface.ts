export interface WheelWordState {
  slotKey: number;
  text: string;
  offsetY: number;
  scale: number;
  opacity: number;
  isActive: boolean;
}

export interface PromptBarProps {
  visiblePrefix: string;
  visibleTypedWord: string;
  caretVisible: boolean;
  showWheel: boolean;
  wheelItems: WheelWordState[];
  textColor: string;
  primaryColor: string;
  sendActive: number;
  sendScale: number;
  sendRingProgress: number;
  sendRingOpacity: number;
}
