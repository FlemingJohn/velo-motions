import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CircleBadgeProps } from "./CircleBadge.interface";
import styles from "./CircleBadge.module.css";

export const CircleBadge: React.FC<CircleBadgeProps> = ({
  brand,
  offsetX,
  scale,
  opacity,
  blur,
}) => {
  const badgeRef = useCssVariables<HTMLDivElement>({
    "--badge-x": `${offsetX}px`,
    "--badge-scale": String(scale),
    "--badge-opacity": String(opacity),
    "--badge-blur": `${blur}px`,
  });

  return (
    <div ref={badgeRef} className={styles.badge}>
      <BrandLogo brand={brand} size="medium" />
    </div>
  );
};
