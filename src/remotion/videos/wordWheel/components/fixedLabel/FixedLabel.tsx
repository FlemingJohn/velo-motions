import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { FixedLabelProps } from "./FixedLabel.interface";
import styles from "./FixedLabel.module.css";

export const FixedLabel: React.FC<FixedLabelProps> = ({
  text,
  textColor,
  blurPx,
}) => {
  const labelRef = useCssVariables<HTMLSpanElement>({
    "--label-color": textColor,
    "--label-blur": `${blurPx}px`,
  });

  return (
    <span ref={labelRef} className={styles.label}>
      {text.trim()}
    </span>
  );
};
