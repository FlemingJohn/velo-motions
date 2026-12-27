import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { FeatureWallProps } from "./FeatureWall.interface";
import styles from "./FeatureWall.module.css";
import { CenterLogo } from "./components/centerLogo/CenterLogo";
import { PillRow } from "./components/pillRow/PillRow";
import { useFeatureWall } from "./useFeatureWall";

export const FeatureWall: React.FC<FeatureWallProps> = ({
  brand,
  features,
}) => {
  const motion = useFeatureWall(features, brand.productName);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--wall-scale": String(motion.wallScale),
    "--wall-blur": `${motion.wallBlurPx}px`,
    "--wall-opacity": String(motion.wallOpacity),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.wall}>
          {motion.topRows.map((row) => (
            <PillRow
              key={row.key}
              pills={row.pills}
              offsetX={row.offsetX}
              isMuted={row.isMuted}
              textColor={brand.textColor}
              mutedColor={brand.secondaryTextColor}
            />
          ))}

          <div className={styles.centerRow}>
            <div className={`${styles.centerHalf} ${styles.centerLeft}`}>
              <PillRow
                pills={motion.centerLeftPills}
                offsetX={0}
                isMuted={false}
                textColor={brand.textColor}
                mutedColor={brand.secondaryTextColor}
                side="left"
              />
            </div>
            <div className={`${styles.centerHalf} ${styles.centerRight}`}>
              <PillRow
                pills={motion.centerRightPills}
                offsetX={0}
                isMuted={false}
                textColor={brand.textColor}
                mutedColor={brand.secondaryTextColor}
                side="right"
              />
            </div>
          </div>

          {motion.bottomRows.map((row) => (
            <PillRow
              key={row.key}
              pills={row.pills}
              offsetX={row.offsetX}
              isMuted={row.isMuted}
              textColor={brand.textColor}
              mutedColor={brand.secondaryTextColor}
            />
          ))}
        </div>

        <div className={styles.vignette} />

        <CenterLogo brand={brand} scale={motion.logoScale} />
      </AbsoluteFill>
    </div>
  );
};
