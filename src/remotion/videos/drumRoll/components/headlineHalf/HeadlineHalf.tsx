import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HeadlineHalfProps } from "./HeadlineHalf.interface";
import styles from "./HeadlineHalf.module.css";

export const HeadlineHalf: React.FC<HeadlineHalfProps> = ({
  text,
  align,
  color,
  opacity,
  blur,
  offsetX,
}) => {
  const textRef = useCssVariables<HTMLSpanElement>({
    "--headline-color": color,
    "--headline-opacity": String(opacity),
    "--headline-blur": `${blur}px`,
    "--headline-x": `${offsetX}px`,
  });

  return (
    <span
      ref={textRef}
      className={`${styles.text} ${align === "right" ? styles.right : styles.left}`}
    >
      {text}
    </span>
  );
};
