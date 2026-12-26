import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AppBadgeIconProps } from "./AppBadgeIcon.interface";
import styles from "./AppBadgeIcon.module.css";

export const AppBadgeIcon: React.FC<AppBadgeIconProps> = ({
  brand,
  badgeCount,
  opacity,
  blur,
  scale,
  offsetX,
  badgeScale,
  badgeOpacity,
}) => {
  const iconRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--badge-color": brand.primaryColor,
    "--icon-opacity": String(opacity),
    "--icon-blur": `${blur}px`,
    "--icon-scale": String(scale),
    "--icon-offset-x": `${offsetX}px`,
    "--badge-scale": String(badgeScale),
    "--badge-opacity": String(badgeOpacity),
  });

  return (
    <div ref={iconRef} className={styles.anchor}>
      <div className={styles.tile}>
        <BrandLogo brand={brand} size="large" />
      </div>
      <div className={styles.badge}>{badgeCount}</div>
    </div>
  );
};
