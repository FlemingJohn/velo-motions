import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { BrowserTabProps } from "./BrowserTab.interface";
import styles from "./BrowserTab.module.css";

export const BrowserTab: React.FC<BrowserTabProps> = ({
  variant,
  brand,
  label,
  offsetY = 0,
  opacity = 1,
}) => {
  const tabRef = useCssVariables<HTMLDivElement>({
    "--tab-y": `${offsetY}px`,
    "--tab-opacity": String(opacity),
    "--active-text-color": brand?.textColor ?? "#0f172a",
  });

  if (variant === "active" && brand) {
    const cleanLabel = label?.trim();

    return (
      <div ref={tabRef} className={styles.activeTab}>
        <div className={styles.logoBadge}>
          <div className={styles.logoScale}>
            <BrandLogo brand={brand} size="small" />
          </div>
        </div>
        {cleanLabel ? (
          <span className={styles.activeLabel}>{cleanLabel}</span>
        ) : null}
        <svg
          className={styles.closeIcon}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 9L23 23M23 9L9 23"
            stroke="#8e939c"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div ref={tabRef} className={styles.inactiveTab}>
      <span className={styles.inactiveCutout} />
      {label ? <span className={styles.inactiveLabel}>{label}</span> : null}
    </div>
  );
};
