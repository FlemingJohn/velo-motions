export interface TerminalBodyProps {
  promptSymbol: string;
  command: string;
  cursorOpacity: number;
  outputLines: string[];
  scrollOffsetY: number;
  textColor: string;
}
