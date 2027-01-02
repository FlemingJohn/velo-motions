import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { GlintLockup } from "./components/glintLockup/GlintLockup";
import type { LogoGlintProps } from "./LogoGlint.interface";
import styles from "./LogoGlint.module.css";
import { useLogoGlint } from "./useLogoGlint";

export const LogoGlint: React.FC<LogoGlintProps> = ({ brand, wordmark }) => {
  const displayWordmark = wordmark?.trim() || brand.productName;
  const motion = useLogoGlint(displayWordmark, brand);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--studio-gradient": motion.studioGradient,
    "--wash-gradient": motion.washGradient,
    "--wash-opacity": String(motion.washOpacity),
    "--wash-shift": `${motion.washShiftPercent}%`,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.studioBackdrop} />
        <div className={styles.studioWash} />
        <div className={styles.stage}>
          <GlintLockup
            brand={brand}
            wordmark={displayWordmark}
            fontSizePx={motion.fontSizePx}
            lockupScale={motion.lockupScale}
            lockupOffsetY={motion.lockupOffsetY}
            ghostOpacity={motion.ghostOpacity}
            ghostFilter={motion.ghostFilter}
            crispMask={motion.crispMask}
            glintCenterPercent={motion.glintCenterPercent}
            glintOpacity={motion.glintOpacity}
            glintBandGradient={motion.glintBandGradient}
            glintCoreGradient={motion.glintCoreGradient}
            crestMask={motion.crestMask}
            crestOpacity={motion.crestOpacity}
            crestColor={motion.crestColor}
            crestGlowInner={motion.crestGlowInner}
            crestGlowOuter={motion.crestGlowOuter}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
