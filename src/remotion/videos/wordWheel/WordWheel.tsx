import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WordWheelProps } from "./WordWheel.interface";
import styles from "./WordWheel.module.css";
import { FixedLabel } from "./components/fixedLabel/FixedLabel";
import { WheelColumn } from "./components/wheelColumn/WheelColumn";
import { useWordWheel } from "./useWordWheel";

export const WordWheel: React.FC<WordWheelProps> = ({
  brand,
  fixedPrefix,
  words,
  selectedIndex,
}) => {
  const motion = useWordWheel(words, selectedIndex);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--stage-x": `${motion.exitDriftX}px`,
    "--stage-opacity": String(motion.stageOpacity),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.leftPane}>
            <FixedLabel
              text={fixedPrefix}
              textColor={brand.textColor}
              blurPx={motion.prefixBlur}
            />
          </div>
          <div className={styles.rightPane}>
            <WheelColumn
              items={motion.items}
              textColor={brand.textColor}
            />
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
