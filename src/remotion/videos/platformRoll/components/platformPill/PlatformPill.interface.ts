export interface PlatformPillState {
  slotKey: number;
  name: string;
  icon?: string;
  widthPx: number;
  heightPx: number;
  radiusPx: number;
  offsetY: number;
  opacity: number;
  labelOpacity: number;
  iconSizePx: number;
  accentStrength: number;
  isPrimaryFocus: boolean;
}

export interface PlatformPillProps {
  pill: PlatformPillState;
  textColor: string;
  primaryColor: string;
}
