import React from "react";
import { CursorArrow } from "@/shared/components/cursorArrow/CursorArrow";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ClickCursorProps } from "./ClickCursor.interface";
import styles from "./ClickCursor.module.css";

export const ClickCursor: React.FC<ClickCursorProps> = ({
  opacity,
  offsetX,
  offsetY,
  scale,
}) => {
  const cursorRef = useCssVariables<HTMLDivElement>({
    "--cursor-opacity": String(opacity),
    "--cursor-x": `${offsetX}px`,
    "--cursor-y": `${offsetY}px`,
    "--cursor-scale": String(scale),
  });

  return (
    <div ref={cursorRef} className={styles.cursor}>
      <CursorArrow />
    </div>
  );
};
