import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { FullStopProps } from "./FullStop.interface";
import styles from "./FullStop.module.css";
import { InputBar } from "./components/inputBar/InputBar";
import { MorphDot } from "./components/morphDot/MorphDot";
import { RevealText } from "./components/revealText/RevealText";
import { useFullStop } from "./useFullStop";

export const FullStop: React.FC<FullStopProps> = ({ brand, text }) => {
  const motion = useFullStop();

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        {motion.showBar ? (
          <InputBar
            cardColor={brand.cardColor}
            secondaryColor="#d8dce2"
            cutoutOpacity={motion.cutoutOpacity}
          />
        ) : null}

        {motion.showLaunchDot ? (
          <MorphDot
            width={motion.launchDotWidth}
            height={motion.launchDotHeight}
            offsetX={motion.launchDotX}
            offsetY={motion.launchDotY}
            blur={0}
            opacity={1}
            color={brand.textColor}
            placement="canvas"
          />
        ) : null}

        {motion.showRevealScene ? (
          <RevealText
            text={text}
            textColor={brand.textColor}
            sharpStart={motion.sharpStart}
            sharpEnd={motion.sharpEnd}
            blurStart={motion.blurStart}
            blurEnd={motion.blurEnd}
            blurOpacity={motion.blurOpacity}
            periodOpacity={motion.periodOpacity}
            showSettleDot={motion.showSettleDot}
            settleDotWidth={motion.settleDotWidth}
            settleDotHeight={motion.settleDotHeight}
            settleDotOffsetX={motion.settleDotOffsetX}
            settleDotOffsetY={motion.settleDotOffsetY}
            settleDotBlur={motion.settleDotBlur}
            settleDotOpacity={motion.settleDotOpacity}
          />
        ) : null}
      </AbsoluteFill>
    </div>
  );
};
