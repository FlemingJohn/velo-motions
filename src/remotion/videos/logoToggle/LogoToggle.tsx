import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LogoToggleProps } from "./LogoToggle.interface";
import styles from "./LogoToggle.module.css";
import { ToggleCard } from "./components/toggleCard/ToggleCard";
import { useLogoToggle } from "./useLogoToggle";

export const LogoToggle: React.FC<LogoToggleProps> = ({ brand, label }) => {
  const displayLabel = label?.trim() || brand.productName;
  const motion = useLogoToggle(displayLabel);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <ToggleCard
            brand={brand}
            label={displayLabel}
            cardScale={motion.cardScale}
            cardOpacity={motion.cardOpacity}
            cardOffsetY={motion.cardOffsetY}
            cardBlur={motion.cardBlur}
            cardPaddingX={motion.cardPaddingX}
            cardRadius={motion.cardRadius}
            contentMaxWidth={motion.contentMaxWidth}
            contentGap={motion.contentGap}
            contentOpacity={motion.contentOpacity}
            contentOffsetX={motion.contentOffsetX}
            contentBlur={motion.contentBlur}
            logoScale={motion.logoScale}
            logoOpacity={motion.logoOpacity}
            toggleProgress={motion.toggleProgress}
            knobStretchX={motion.knobStretchX}
            knobScale={motion.knobScale}
            glowOpacity={motion.glowOpacity}
            glowScale={motion.glowScale}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
