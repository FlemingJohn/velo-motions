export interface ChecklistRowState {
  index: number;
  title: string;
  detailLeft: string;
  detailRight: string;
  hasArrow: boolean;
  badge?: string;
  topPx: number;
  connectorHeightPx: number;
  connectorScaleY: number;
  showConnector: boolean;
  opacity: number;
  offsetY: number;
  blurPx: number;
  titleOpacity: number;
  checkFill: number;
  checkDashOffset: number;
  detailLeftOpacity: number;
  detailRightOpacity: number;
  badgeFill: number;
}

export interface ChecklistRowProps {
  row: ChecklistRowState;
  primaryColor: string;
  textColor: string;
  secondaryTextColor: string;
}
