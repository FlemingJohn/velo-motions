import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CommandHeadlineProps } from "./CommandHeadline.interface";
import styles from "./CommandHeadline.module.css";

export const CommandHeadline: React.FC<CommandHeadlineProps> = ({
  headline,
  offsetX,
  scale,
  opacity,
  blurX,
  filterId,
  textColor,
}) => {
  const ref = useCssVariables<HTMLDivElement>({
    "--headline-color": textColor,
    "--headline-x": `${offsetX}px`,
    "--headline-scale": String(scale),
    "--headline-opacity": String(opacity),
    "--headline-filter": blurX > 0.15 ? `url(#${filterId})` : "none",
  });

  return (
    <div ref={ref} className={styles.headline}>
      {headline}
    </div>
  );
};
