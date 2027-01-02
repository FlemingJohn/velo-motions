import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TextGlowLoadingStateProps } from "./TextGlowLoadingState.interface";
import styles from "./TextGlowLoadingState.module.css";
import { GlowStatus } from "./components/glowStatus/GlowStatus";
import { useTextGlowLoadingState } from "./useTextGlowLoadingState";

export const TextGlowLoadingState: React.FC<TextGlowLoadingStateProps> = ({
  brand,
  statusText,
}) => {
  const motion = useTextGlowLoadingState(statusText, brand);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--studio-gradient": motion.studioGradient,
    "--wash-gradient": motion.washGradient,
    "--wash-opacity": motion.washOpacity.toFixed(3),
    "--wash-shift-x": `${motion.washShiftX.toFixed(2)}%`,
    "--wash-shift-y": `${motion.washShiftY.toFixed(2)}%`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.studioBackdrop} aria-hidden="true" />
        <div className={styles.studioWash} aria-hidden="true" />
        <div className={styles.stage}>
          <GlowStatus
            text={motion.displayText}
            fontSizePx={motion.fontSizePx}
            opacity={motion.opacity}
            translateY={motion.translateY}
            scale={motion.scale}
            shimmerGradient={motion.shimmerGradient}
            glowMask={motion.glowMask}
            glowColor={motion.glowColor}
            glowOpacity={motion.glowOpacity}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
