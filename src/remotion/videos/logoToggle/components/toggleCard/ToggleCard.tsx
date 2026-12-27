import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { ToggleSwitch } from "../toggleSwitch/ToggleSwitch";
import type { ToggleCardProps } from "./ToggleCard.interface";
import styles from "./ToggleCard.module.css";

export const ToggleCard: React.FC<ToggleCardProps> = ({
  brand,
  label,
  cardScale,
  cardOpacity,
  cardOffsetY,
  cardBlur,
  cardPaddingX,
  cardRadius,
  contentMaxWidth,
  contentGap,
  contentOpacity,
  contentOffsetX,
  contentBlur,
  logoScale,
  logoOpacity,
  toggleProgress,
  knobStretchX,
  knobScale,
  glowOpacity,
  glowScale,
}) => {
  const cardRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--text-color": brand.textColor,
    "--card-scale": String(cardScale),
    "--card-opacity": String(cardOpacity),
    "--card-y": `${cardOffsetY}px`,
    "--card-blur": `${cardBlur}px`,
    "--card-padding-x": `${cardPaddingX}px`,
    "--card-radius": `${cardRadius}px`,
    "--content-max-width": `${contentMaxWidth}px`,
    "--content-gap": `${contentGap}px`,
    "--content-opacity": String(contentOpacity),
    "--content-x": `${contentOffsetX}px`,
    "--content-blur": `${contentBlur}px`,
    "--logo-scale": String(logoScale),
    "--logo-opacity": String(logoOpacity),
  });

  return (
    <div ref={cardRef} className={styles.card}>
      <div className={styles.logoSlot}>
        <BrandLogo brand={brand} size="medium" />
      </div>
      <div className={styles.collapseGroup}>
        <div className={styles.innerRow}>
          <span className={styles.label}>{label}</span>
          <ToggleSwitch
            progress={toggleProgress}
            activeColor={brand.primaryColor}
            accentColor={brand.accentColor}
            knobStretchX={knobStretchX}
            knobScale={knobScale}
            glowOpacity={glowOpacity}
            glowScale={glowScale}
          />
        </div>
      </div>
    </div>
  );
};
