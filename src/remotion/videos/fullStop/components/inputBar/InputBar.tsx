import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { InputBarProps } from "./InputBar.interface";
import styles from "./InputBar.module.css";

export const InputBar: React.FC<InputBarProps> = ({
  cardColor,
  secondaryColor,
  cutoutOpacity,
}) => {
  const barRef = useCssVariables<HTMLDivElement>({
    "--card-color": cardColor,
    "--secondary-color": secondaryColor,
    "--cutout-opacity": String(cutoutOpacity),
  });

  return (
    <div ref={barRef} className={styles.bar}>
      <div className={styles.secondaryDot} />
      <div className={styles.cutoutArc} />
    </div>
  );
};
