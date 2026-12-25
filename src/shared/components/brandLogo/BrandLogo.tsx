import React from "react";
import { Img } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { BrandLogoProps } from "./BrandLogo.interface";
import styles from "./BrandLogo.module.css";

export const BrandLogo: React.FC<BrandLogoProps> = ({ brand, size }) => {
  const boxRef = useCssVariables<HTMLDivElement>({
    "--primary-color": brand.primaryColor,
    "--accent-color": brand.accentColor,
    "--shadow-color": `${brand.primaryColor}66`,
  });

  const sizeClass =
    size === "large"
      ? styles.large
      : size === "small"
        ? styles.small
        : styles.medium;

  if (brand.logoUrl) {
    return (
      <Img
        src={brand.logoUrl}
        className={`${styles.logoImage} ${sizeClass}`}
      />
    );
  }

  return (
    <div ref={boxRef} className={`${styles.logoBox} ${sizeClass}`}>
      {brand.productName.slice(0, 1).toUpperCase()}
    </div>
  );
};
