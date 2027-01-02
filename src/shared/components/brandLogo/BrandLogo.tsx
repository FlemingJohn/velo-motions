import React from "react";
import { Img } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { BrandLogoProps } from "./BrandLogo.interface";
import styles from "./BrandLogo.module.css";

export const BrandLogo: React.FC<BrandLogoProps> = ({ brand, size }) => {
  const boxRef = useCssVariables<HTMLDivElement>({
    "--primary-color": brand.primaryColor,
    "--accent-color": brand.accentColor,
    "--shadow-color": `${brand.primaryColor}4d`,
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
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={styles.mark}
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="8"
          className={styles.frame}
        />
        <path
          d="M7 20.5C11.5 20.5 12.8 11.5 16 11.5C19.2 11.5 20.5 20.5 25 13"
          className={styles.curve}
        />
        <circle cx="25" cy="13" r="2.2" className={styles.dot} />
      </svg>
    </div>
  );
};
