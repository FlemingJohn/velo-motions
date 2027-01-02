import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { NudgeLockupProps } from "./NudgeLockup.interface";
import styles from "./NudgeLockup.module.css";

export const NudgeLockup: React.FC<NudgeLockupProps> = ({
  brand,
  wordmark,
  gap,
  fontSize,
  lockupOffsetX,
  wordOffsetY,
  wordOpacity,
  wordBlur,
  badgeScale,
  badgeOffsetX,
  badgeOffsetY,
  badgeOpacity,
  badgeBlur,
}) => {
  const lockupRef = useCssVariables<HTMLDivElement>({
    "--lockup-gap": `${gap}px`,
    "--lockup-x": `${lockupOffsetX}px`,
    "--word-font-size": `${fontSize}px`,
    "--word-color": brand.textColor,
    "--word-y": `${wordOffsetY}px`,
    "--word-opacity": String(wordOpacity),
    "--word-blur": `${wordBlur}px`,
    "--badge-scale": String(badgeScale),
    "--badge-x": `${badgeOffsetX}px`,
    "--badge-y": `${badgeOffsetY}px`,
    "--badge-opacity": String(badgeOpacity),
    "--badge-blur": `${badgeBlur}px`,
  });

  return (
    <div ref={lockupRef} className={styles.lockup}>
      <span className={styles.wordmark}>{wordmark}</span>
      <div className={styles.badge}>
        <BrandLogo brand={brand} size="medium" />
      </div>
    </div>
  );
};
