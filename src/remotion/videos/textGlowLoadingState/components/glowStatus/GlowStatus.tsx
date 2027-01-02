import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { GlowStatusProps } from "./GlowStatus.interface";
import styles from "./GlowStatus.module.css";

export const GlowStatus: React.FC<GlowStatusProps> = ({
  text,
  fontSizePx,
  opacity,
  translateY,
  scale,
  shimmerGradient,
  glowMask,
  glowColor,
  glowOpacity,
}) => {
  const wrapperRef = useCssVariables<HTMLDivElement>({
    "--status-font-size": `${fontSizePx}px`,
    "--status-opacity": opacity.toFixed(3),
    "--status-translate-y": `${translateY.toFixed(2)}px`,
    "--status-scale": scale.toFixed(4),
    "--shimmer-gradient": shimmerGradient,
    "--glow-mask": glowMask,
    "--glow-color": glowColor,
    "--glow-opacity": glowOpacity.toFixed(3),
  });

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <span
        className={`${styles.layerBase} ${styles.glowLayer}`}
        aria-hidden="true"
      >
        {text}
      </span>
      <span className={`${styles.layerBase} ${styles.shimmerText}`}>
        {text}
      </span>
    </div>
  );
};
