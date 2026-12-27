import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { UnfoldWordmarkProps } from "./UnfoldWordmark.interface";
import styles from "./UnfoldWordmark.module.css";

export const UnfoldWordmark: React.FC<UnfoldWordmarkProps> = ({
  text,
  color,
  fontSize,
  slideX,
  clipLeftPx,
  letterSpacingEm,
  opacity,
}) => {
  const wrapRef = useCssVariables<HTMLDivElement>({
    "--word-color": color,
    "--word-font-size": `${fontSize}px`,
    "--word-slide-x": `${slideX}px`,
    "--word-clip-left": `${clipLeftPx}px`,
    "--word-letter-spacing": `${letterSpacingEm}em`,
    "--word-opacity": String(opacity),
  });

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <span className={styles.text}>{text}</span>
    </div>
  );
};
