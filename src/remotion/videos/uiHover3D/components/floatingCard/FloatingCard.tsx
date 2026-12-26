import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { FloatingCardProps } from "./FloatingCard.interface";
import styles from "./FloatingCard.module.css";

export const FloatingCard: React.FC<FloatingCardProps> = ({
  lift,
  depth = 74,
  children,
}) => {
  const cardRef = useCssVariables<HTMLDivElement>({
    "--lift-x": `${(-lift * 10).toFixed(2)}px`,
    "--lift-y": `${(-lift * 14).toFixed(2)}px`,
    "--lift-z": `${(lift * depth).toFixed(2)}px`,
    "--shadow-y": `${(8 + lift * 28).toFixed(1)}px`,
    "--shadow-blur": `${(18 + lift * 36).toFixed(1)}px`,
    "--shadow-alpha": (0.05 + lift * 0.14).toFixed(3),
  });

  return (
    <div ref={cardRef} className={styles.card}>
      {children}
    </div>
  );
};
