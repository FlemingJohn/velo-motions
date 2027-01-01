import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { PlatformRollProps } from "./PlatformRoll.interface";
import styles from "./PlatformRoll.module.css";
import { PlatformColumn } from "./components/platformColumn/PlatformColumn";
import { usePlatformRoll } from "./usePlatformRoll";

export const PlatformRoll: React.FC<PlatformRollProps> = ({
  brand,
  headline,
  platforms,
  selectedIndex,
}) => {
  const motion = usePlatformRoll(platforms, selectedIndex);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--stage-x": `${motion.stageDriftX}px`,
    "--headline-x": `${motion.headlineNudgeX}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.layout}>
          <div className={styles.leftPane}>
            <div className={styles.headline}>{headline}</div>
          </div>
          <div className={styles.rightPane}>
            <PlatformColumn
              pills={motion.pills}
              textColor={brand.textColor}
              primaryColor={brand.primaryColor}
            />
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
