import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HeadlineSwitchProps } from "./HeadlineSwitch.interface";
import styles from "./HeadlineSwitch.module.css";

export const HeadlineSwitch: React.FC<HeadlineSwitchProps> = ({
  firstHeadline,
  secondHeadline,
  firstOpacity,
  firstOffsetY,
  secondOpacity,
  secondOffsetY,
  textColor,
  secondaryTextColor,
}) => {
  const containerRef = useCssVariables<HTMLDivElement>({
    "--first-opacity": String(firstOpacity),
    "--first-offset-y": `${firstOffsetY}px`,
    "--second-opacity": String(secondOpacity),
    "--second-offset-y": `${secondOffsetY}px`,
    "--text-color": textColor,
    "--secondary-text-color": secondaryTextColor,
  });

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.firstLine}>{firstHeadline}</div>
      <div className={styles.secondLine}>{secondHeadline}</div>
    </div>
  );
};
