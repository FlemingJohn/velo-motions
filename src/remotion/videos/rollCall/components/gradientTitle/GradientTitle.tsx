import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { GradientTitleProps } from "./GradientTitle.interface";
import styles from "./GradientTitle.module.css";

export const GradientTitle: React.FC<GradientTitleProps> = ({
  brand,
  text,
  gradientPosition,
}) => {
  const titleRef = useCssVariables<HTMLHeadingElement>({
    "--muted-color": brand.secondaryTextColor,
    "--ink-color": brand.textColor,
    "--primary-color": brand.primaryColor,
    "--gradient-pos": `${gradientPosition}%`,
  });

  return (
    <h2 ref={titleRef} className={styles.title}>
      {text}
    </h2>
  );
};
