import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LoadingDotsProps } from "./LoadingDots.interface";
import styles from "./LoadingDots.module.css";
import { PulseDot } from "./components/pulseDot/PulseDot";
import { useLoadingDots } from "./useLoadingDots";

export const LoadingDots: React.FC<LoadingDotsProps> = ({ brand, label }) => {
  const motion = useLoadingDots();
  const trimmedLabel = label ? label.trim() : "";

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--primary-color": brand.primaryColor,
    "--text-color": brand.textColor,
    "--secondary-color": brand.secondaryTextColor,
    "--row-offset-y": `${motion.rowOffsetY.toFixed(2)}px`,
    "--label-opacity": motion.labelOpacity.toFixed(3),
    "--label-offset-y": `${motion.labelOffsetY.toFixed(2)}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.row}>
            {motion.dots.map((dot) => (
              <PulseDot
                key={dot.id}
                offsetY={dot.offsetY}
                scale={dot.scale}
                colorMix={dot.colorMix}
              />
            ))}
          </div>
          {trimmedLabel ? (
            <span className={styles.label}>{trimmedLabel}</span>
          ) : null}
        </div>
      </AbsoluteFill>
    </div>
  );
};
