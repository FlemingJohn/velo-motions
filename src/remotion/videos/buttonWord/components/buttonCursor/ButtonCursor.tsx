import React from "react";
import { CursorArrow } from "@/shared/components/cursorArrow/CursorArrow";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ButtonCursorProps } from "./ButtonCursor.interface";
import styles from "./ButtonCursor.module.css";

export const ButtonCursor: React.FC<ButtonCursorProps> = ({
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
