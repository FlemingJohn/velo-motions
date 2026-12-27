import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DialInProps } from "./DialIn.interface";
import styles from "./DialIn.module.css";
import { DialCaption } from "./components/dialCaption/DialCaption";
import { DialWheel } from "./components/dialWheel/DialWheel";
import { useDialIn } from "./useDialIn";

export const DialIn: React.FC<DialInProps> = ({
  brand,
  targetValue,
  unit = "",
  prefixText = "",
  suffixText = "",
}) => {
  const motion = useDialIn(targetValue, unit, prefixText, suffixText);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <DialWheel
            ticks={motion.ticks}
            radiusPx={motion.dialRadius}
            fontSizePx={motion.dialFontSize}
            needleAngleDeg={motion.needleAngleDeg}
            needleOpacity={motion.needleOpacity}
            textColor={brand.textColor}
          />
          <DialCaption
            targetLabel={motion.targetLabel}
            prefixWords={motion.prefixWords}
            suffixWords={motion.suffixWords}
            visible={motion.handoffActive}
            landProgress={motion.landProgress}
            landOffsetY={motion.landOffsetY}
            landScale={motion.landScale}
            fontSizePx={motion.captionFontSize}
            textColor={brand.textColor}
            mutedColor={brand.secondaryTextColor}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
