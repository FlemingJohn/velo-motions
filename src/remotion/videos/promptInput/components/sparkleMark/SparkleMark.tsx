import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SparkleMarkProps } from "./SparkleMark.interface";
import styles from "./SparkleMark.module.css";

export const SparkleMark: React.FC<SparkleMarkProps> = ({
  variant,
  primaryColor,
  scale = 1,
  rotateDeg = 0,
  opacity = 1,
}) => {
  const markRef = useCssVariables<HTMLDivElement>({
    "--star-color": variant === "hero" ? "#6b7280" : primaryColor,
    "--mark-scale": String(scale),
    "--mark-rotate": `${rotateDeg}deg`,
    "--mark-opacity": String(opacity),
  });

  const className = variant === "hero" ? styles.hero : styles.icon;

  return (
    <div ref={markRef} className={className} aria-hidden="true">
      <svg className={styles.svg} viewBox="0 0 120 120" fill="none">
        <path
          className={styles.starPrimary}
          d="M44 28C47 47 53 53 72 56C53 59 47 65 44 84C41 65 35 59 16 56C35 53 41 47 44 28Z"
        />
        <path
          className={styles.starSecondary}
          d="M84 12C85.8 22 89 25.2 99 27C89 28.8 85.8 32 84 42C82.2 32 79 28.8 69 27C79 25.2 82.2 22 84 12Z"
        />
        <path
          className={styles.starSecondary}
          d="M84 74C85.6 82.4 88.6 85.4 97 87C88.6 88.6 85.6 91.6 84 100C82.4 91.6 79.4 88.6 71 87C79.4 85.4 82.4 82.4 84 74Z"
        />
      </svg>
    </div>
  );
};
