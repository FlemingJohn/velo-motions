import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { GlowSweepProps } from "./GlowSweep.interface";
import styles from "./GlowSweep.module.css";
import { SweepText } from "./components/sweepText/SweepText";
import { useGlowSweep } from "./useGlowSweep";

export const GlowSweep: React.FC<GlowSweepProps> = ({ brand, text }) => {
  const motion = useGlowSweep(text, brand);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--studio-gradient": motion.studioGradient,
    "--wash-gradient": motion.washGradient,
    "--wash-opacity": String(motion.washOpacity),
    "--wash-shift": `${motion.washShiftPercent.toFixed(2)}%`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.studioBackdrop} aria-hidden="true" />
        <div className={styles.studioWash} aria-hidden="true" />
        <div className={styles.stage}>
          <SweepText
            text={motion.displayText}
            fontSizePx={motion.fontSizePx}
            scale={motion.scale}
            inkColor={motion.inkColor}
            inkMask={motion.inkMask}
            inkOpacity={motion.inkOpacity}
            crestColor={motion.crestColor}
            crestEdge={motion.crestEdge}
            glowInner={motion.glowInner}
            glowOuter={motion.glowOuter}
            crestMask={motion.crestMask}
            crestOpacity={motion.crestOpacity}
            bloomColor={motion.bloomColor}
            bloomOpacity={motion.bloomOpacity}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
