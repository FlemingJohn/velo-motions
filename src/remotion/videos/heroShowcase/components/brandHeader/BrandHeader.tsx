import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { BrandHeaderProps } from "./BrandHeader.interface";
import styles from "./BrandHeader.module.css";

export const BrandHeader: React.FC<BrandHeaderProps> = ({
  brand,
  opacity,
  offsetY,
  scale,
}) => {
  const headerRef = useCssVariables<HTMLDivElement>({
    "--opacity": String(opacity),
    "--offset-y": `${offsetY}px`,
    "--scale": String(scale),
    "--text-color": brand.textColor,
  });

  return (
    <div ref={headerRef} className={styles.header}>
      <BrandLogo brand={brand} size="medium" />
      <span className={styles.productName}>{brand.productName}</span>
    </div>
  );
};
