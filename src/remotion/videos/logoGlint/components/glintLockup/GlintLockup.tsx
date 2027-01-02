import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { GlintLockupProps } from "./GlintLockup.interface";
import styles from "./GlintLockup.module.css";

export const GlintLockup: React.FC<GlintLockupProps> = ({
  brand,
  wordmark,
  fontSizePx,
  lockupScale,
  lockupOffsetY,
  ghostOpacity,
  ghostFilter,
  crispMask,
  glintCenterPercent,
  glintOpacity,
  glintBandGradient,
  glintCoreGradient,
  crestMask,
  crestOpacity,
  crestColor,
  crestGlowInner,
  crestGlowOuter,
}) => {
  const wrapperRef = useCssVariables<HTMLDivElement>({
    "--wordmark-size": `${fontSizePx}px`,
    "--wordmark-color": brand.textColor,
    "--lockup-scale": String(lockupScale),
    "--lockup-y": `${lockupOffsetY}px`,
    "--ghost-opacity": String(ghostOpacity),
    "--ghost-filter": ghostFilter,
    "--crisp-mask": crispMask,
    "--glint-left": `${glintCenterPercent}%`,
    "--glint-opacity": String(glintOpacity),
    "--glint-band-gradient": glintBandGradient,
    "--glint-core-gradient": glintCoreGradient,
    "--crest-mask": crestMask,
    "--crest-opacity": String(crestOpacity),
    "--crest-color": crestColor,
    "--crest-glow-inner": crestGlowInner,
    "--crest-glow-outer": crestGlowOuter,
  });

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <div className={`${styles.layerRow} ${styles.ghostLayer}`} aria-hidden="true">
        <BrandLogo brand={brand} size="medium" />
        <span className={styles.wordmark}>{wordmark}</span>
      </div>
      <div className={`${styles.layerRow} ${styles.crispLayer}`}>
        <BrandLogo brand={brand} size="medium" />
        <span className={styles.wordmark}>{wordmark}</span>
      </div>
      <div className={`${styles.layerRow} ${styles.crestLayer}`} aria-hidden="true">
        <div className={styles.logoSpacer} />
        <span className={styles.crestWordmark}>{wordmark}</span>
      </div>
      <div className={styles.glintOverlay} aria-hidden="true">
        <div className={styles.glintBand} />
        <div className={styles.glintCore} />
      </div>
    </div>
  );
};
