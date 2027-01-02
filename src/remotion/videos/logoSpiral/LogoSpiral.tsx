import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LogoSpiralProps } from "./LogoSpiral.interface";
import styles from "./LogoSpiral.module.css";
import { SpiralTile } from "./components/spiralTile/SpiralTile";
import { useLogoSpiral } from "./useLogoSpiral";

export const LogoSpiral: React.FC<LogoSpiralProps> = ({
  brand,
  leadWord,
  restText,
}) => {
  const motion = useLogoSpiral(leadWord, restText);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--secondary-color": brand.secondaryTextColor,
    "--headline-size": `${motion.headlineSize}px`,
    "--headline-opacity": String(motion.headlineOpacity),
    "--headline-scale": String(motion.headlineScale),
    "--lead-offset-y": `${motion.leadOffsetY}px`,
    "--rest-offset-y": `${motion.restOffsetY}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          {motion.tiles.map((tile) => (
            <SpiralTile
              key={tile.key}
              tile={tile}
              iconColor={brand.textColor}
            />
          ))}

          <div className={styles.headline}>
            <span className={styles.leadWord}>{leadWord}</span>
            <span className={styles.restText}>{restText}</span>
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
