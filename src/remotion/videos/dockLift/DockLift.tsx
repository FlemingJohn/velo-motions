import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DockLiftProps } from "./DockLift.interface";
import styles from "./DockLift.module.css";
import { DockShelf } from "./components/dockShelf/DockShelf";
import { DockTile } from "./components/dockTile/DockTile";
import { useDockLift } from "./useDockLift";

export const DockLift: React.FC<DockLiftProps> = ({ brand, caption }) => {
  const motion = useDockLift();

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--secondary-text-color": brand.secondaryTextColor,
    "--exit-x": `${motion.exitOffsetX}px`,
    "--exit-blur": `${motion.exitBlur}px`,
    "--exit-opacity": String(motion.exitOpacity),
    "--caption-opacity": String(motion.captionOpacity),
    "--caption-y": `${motion.captionOffsetY}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <DockShelf
            brand={brand}
            shelfWidth={motion.shelfWidth}
            dockOffsetY={motion.dockOffsetY}
            sideShift={motion.sideShift}
          />
          <DockTile
            brand={brand}
            isHero
            offsetY={motion.heroOffsetY}
            scale={motion.heroScale}
            glowOpacity={motion.heroGlowOpacity}
            shadowStrength={motion.heroShadowStrength}
          />
          {caption ? <div className={styles.caption}>{caption}</div> : null}
        </div>
      </AbsoluteFill>
    </div>
  );
};
