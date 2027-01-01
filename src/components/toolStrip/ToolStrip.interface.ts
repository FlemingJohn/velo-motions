export type ToolIconName =
  | "remotion"
  | "nextjs"
  | "react"
  | "typescript"
  | "hackathons";

export interface ToolItem {
  label: string;
  icon: ToolIconName;
}

export interface ToolStripProps {
  items: ToolItem[];
}
