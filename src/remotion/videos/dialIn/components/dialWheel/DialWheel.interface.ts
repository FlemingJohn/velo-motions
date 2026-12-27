import type { DialTick } from "../../DialIn.interface";

export interface DialWheelProps {
  ticks: DialTick[];
  radiusPx: number;
  fontSizePx: number;
  needleAngleDeg: number;
  needleOpacity: number;
  textColor: string;
}
