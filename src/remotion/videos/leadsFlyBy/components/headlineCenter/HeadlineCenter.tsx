import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HeadlineCenterProps } from "./HeadlineCenter.interface";
import styles from "./HeadlineCenter.module.css";

export const HeadlineCenter: React.FC<HeadlineCenterProps> = ({
  text,
  color,
  offsetX,
  opacity,
}) => {
  const wrapRef = useCssVariables<HTMLDivElement>({
    "--headline-color": color,
    "--headline-x": `${offsetX}px`,
    "--headline-opacity": String(opacity),
  });

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div className={styles.headline}>{text}</div>
    </div>
  );
};
