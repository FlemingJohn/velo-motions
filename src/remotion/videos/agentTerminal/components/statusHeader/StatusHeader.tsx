import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { StatusHeaderProps } from "./StatusHeader.interface";
import styles from "./StatusHeader.module.css";

export const StatusHeader: React.FC<StatusHeaderProps> = ({
  productName,
  statusPrefix,
  statusLabel,
  textColor,
  secondaryTextColor,
  accentColor,
}) => {
  const headerRef = useCssVariables<HTMLDivElement>({
    "--header-text": textColor,
    "--header-muted": secondaryTextColor,
    "--header-accent": accentColor,
  });

  return (
    <div ref={headerRef} className={styles.header}>
      <span className={styles.productName}>{productName}</span>
      <div className={styles.statusGroup}>
        <span className={styles.statusPrefix}>{statusPrefix}</span>
        <span className={styles.statusDot} />
        <span className={styles.statusLabel}>{statusLabel}</span>
      </div>
    </div>
  );
};
