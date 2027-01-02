import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { PulseDotProps } from "./PulseDot.interface";
import styles from "./PulseDot.module.css";

export const PulseDot: React.FC<PulseDotProps> = ({
  offsetY,
  scale,
  colorMix,
}) => {
  const dotRef = useCssVariables<HTMLDivElement>({
    "--dot-y": `${offsetY.toFixed(2)}px`,
    "--dot-scale": scale.toFixed(4),
    "--dot-mix": `${(colorMix * 100).toFixed(1)}%`,
  });

  return <div ref={dotRef} className={styles.dot} />;
};
