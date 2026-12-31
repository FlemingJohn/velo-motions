import React from "react";
import { CursorArrow } from "@/shared/components/cursorArrow/CursorArrow";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SendCursorProps } from "./SendCursor.interface";
import styles from "./SendCursor.module.css";

export const SendCursor: React.FC<SendCursorProps> = ({
  offsetX,
  offsetY,
  scale,
  opacity,
}) => {
  const cursorRef = useCssVariables<HTMLDivElement>({
    "--cursor-x": `${offsetX}px`,
    "--cursor-y": `${offsetY}px`,
    "--cursor-scale": String(scale),
    "--cursor-opacity": String(opacity),
  });

  return (
    <div ref={cursorRef} className={styles.cursorWrap} aria-hidden="true">
      <CursorArrow />
    </div>
  );
};
