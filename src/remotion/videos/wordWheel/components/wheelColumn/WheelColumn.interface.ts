export interface WheelItemState {
  slotKey: number;
  text: string;
  offsetX: number;
  offsetY: number;
  scale: number;
  stretchY: number;
  opacity: number;
  blurPx: number;
}

export interface WheelColumnProps {
  items: WheelItemState[];
  textColor: string;
}
