import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TriptychWallProps } from "./TriptychWall.interface";
import styles from "./TriptychWall.module.css";
import { WallPanel } from "./components/wallPanel/WallPanel";
import { useTriptychWall } from "./useTriptychWall";

export const TriptychWall: React.FC<TriptychWallProps> = ({
  brand,
  labels,
}) => {
  const motion = useTriptychWall(labels);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--column-gap": `${motion.columnGapPx}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          {motion.panels.map((panel) => (
            <WallPanel
              key={panel.index}
              panel={panel}
              cardColor={brand.cardColor}
              textColor={brand.textColor}
              secondaryTextColor={brand.secondaryTextColor}
            />
          ))}
        </div>
        <div className={styles.vignette} />
      </AbsoluteFill>
    </div>
  );
};
