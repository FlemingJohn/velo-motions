import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LogoUnfoldProps } from "./LogoUnfold.interface";
import styles from "./LogoUnfold.module.css";
import { LogoTile } from "./components/logoTile/LogoTile";
import { UnfoldWordmark } from "./components/unfoldWordmark/UnfoldWordmark";
import { useLogoUnfold } from "./useLogoUnfold";

export const LogoUnfold: React.FC<LogoUnfoldProps> = ({ brand, wordmark }) => {
  const displayWordmark = wordmark?.trim() || brand.productName;
  const motion = useLogoUnfold(displayWordmark);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--lockup-gap": `${motion.gap}px`,
    "--lockup-x": `${motion.lockupOffsetX}px`,
    "--lockup-y": `${motion.lockupOffsetY}px`,
    "--lockup-scale": String(motion.lockupScale),
    "--lockup-opacity": String(motion.lockupOpacity),
    "--lockup-blur": `${motion.lockupBlur}px`,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.lockup}>
          <LogoTile
            brand={brand}
            scale={motion.tileScale}
            opacity={motion.tileOpacity}
          />
          <UnfoldWordmark
            text={displayWordmark}
            color={brand.textColor}
            fontSize={motion.fontSize}
            slideX={motion.wordSlideX}
            clipLeftPx={motion.wordClipLeftPx}
            letterSpacingEm={motion.wordLetterSpacingEm}
            opacity={motion.wordOpacity}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
