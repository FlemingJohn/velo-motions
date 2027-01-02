import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AppStackFlyInProps } from "./AppStackFlyIn.interface";
import styles from "./AppStackFlyIn.module.css";
import { AppTile } from "./components/appTile/AppTile";
import { useAppStackFlyIn } from "./useAppStackFlyIn";

export const AppStackFlyIn: React.FC<AppStackFlyInProps> = ({
  brand,
  text,
}) => {
  const motion = useAppStackFlyIn(text);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--font-size": `${motion.fontSizePx}px`,
    "--camera-x": `${motion.cameraX.toFixed(2)}px`,
    "--camera-scale": motion.cameraScale.toFixed(4),
    "--caret-opacity": String(motion.caretOpacity),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.camera}>
          <div className={styles.line}>
            <span className={styles.visibleText}>{motion.visibleText}</span>
            <span className={styles.caret} />
            <span className={styles.ghostText}>{motion.remainingText}</span>
          </div>
        </div>
        <div className={styles.tileLayer}>
          {motion.tiles.map((tile) => (
            <AppTile
              key={tile.id}
              icon={tile.icon}
              x={tile.x}
              y={tile.y}
              rotateDeg={tile.rotateDeg}
              scale={tile.scale}
              opacity={tile.opacity}
              iconColor={brand.textColor}
            />
          ))}
        </div>
      </AbsoluteFill>
    </div>
  );
};
