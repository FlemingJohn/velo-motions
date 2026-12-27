import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CenterLogoProps } from "./CenterLogo.interface";
import styles from "./CenterLogo.module.css";

export const CenterLogo: React.FC<CenterLogoProps> = ({ brand, scale }) => {
  const logoRef = useCssVariables<HTMLDivElement>({
    "--logo-scale": String(scale),
  });

  return (
    <div ref={logoRef} className={styles.anchor}>
      <div className={styles.mark}>
        <BrandLogo brand={brand} size="large" />
      </div>
    </div>
  );
};
