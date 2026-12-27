import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { StatClaimProps } from "./StatClaim.interface";
import styles from "./StatClaim.module.css";

export const StatClaim: React.FC<StatClaimProps> = ({
  brand,
  fullText,
  visibleText,
  isCompact,
}) => {
  const claimRef = useCssVariables<HTMLDivElement>({
    "--text-color": brand.textColor,
  });

  return (
    <div
      ref={claimRef}
      className={`${styles.wrapper} ${isCompact ? styles.compact : ""}`}
    >
      <span className={styles.measure} aria-hidden="true">
        {fullText}
      </span>
      <span className={styles.visible}>{visibleText}</span>
    </div>
  );
};
