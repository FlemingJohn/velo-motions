import React from "react";
import { AbsoluteFill } from "remotion";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { CursorArrow } from "@/shared/components/cursorArrow/CursorArrow";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SwitchOnProps } from "./SwitchOn.interface";
import styles from "./SwitchOn.module.css";
import { TogglePill } from "./components/togglePill/TogglePill";
import { useSwitchOn } from "./useSwitchOn";

export const SwitchOn: React.FC<SwitchOnProps> = ({ brand, label }) => {
  const displayLabel = label?.trim() || brand.productName;
  const motion = useSwitchOn();

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--primary-color": brand.primaryColor,
  });

  const cursorRef = useCssVariables<HTMLDivElement>({
    "--cursor-x": `${motion.cursorX}px`,
    "--cursor-y": `${motion.cursorY}px`,
    "--cursor-scale": String(motion.cursorScale),
    "--cursor-rotate": `${motion.cursorRotate}deg`,
    "--cursor-opacity": String(motion.cursorOpacity),
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.row}>
            <div className={styles.logoSlot}>
              <BrandLogo brand={brand} size="medium" />
            </div>
            <span className={styles.label}>{displayLabel}</span>
            <div className={styles.toggleSlot}>
              <TogglePill
                progress={motion.toggleProgress}
                fillProgress={motion.fillProgress}
                knobStretchX={motion.knobStretchX}
                pillScale={motion.pillScale}
                glowOpacity={motion.glowOpacity}
                glowScale={motion.glowScale}
              />
              <div ref={cursorRef} className={styles.cursorWrap} aria-hidden="true">
                <CursorArrow />
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
