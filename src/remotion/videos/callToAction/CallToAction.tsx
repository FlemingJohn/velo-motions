import React from "react";
import { AbsoluteFill } from "remotion";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CallToActionProps } from "./CallToAction.interface";
import styles from "./CallToAction.module.css";
import { ActionButton } from "./components/actionButton/ActionButton";
import { ClickCursor } from "./components/clickCursor/ClickCursor";
import { useCallToAction } from "./useCallToAction";

export const CallToAction: React.FC<CallToActionProps> = ({
  brand,
  buttonLabel,
  bottomText,
}) => {
  const motion = useCallToAction();

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--secondary-text-color": brand.secondaryTextColor,
    "--logo-opacity": String(motion.logoOpacity),
    "--logo-scale": String(motion.logoScale),
    "--logo-offset-y": `${motion.logoOffsetY}px`,
    "--bottom-opacity": String(motion.bottomTextOpacity),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.content}>
          <div className={styles.brandRow}>
            <BrandLogo brand={brand} size="large" />
            <span className={styles.productName}>{brand.productName}</span>
          </div>

          <div className={styles.buttonArea}>
            <ActionButton
              label={buttonLabel}
              primaryColor={brand.primaryColor}
              accentColor={brand.accentColor}
              opacity={motion.buttonOpacity}
              offsetY={motion.buttonOffsetY}
              scale={motion.buttonPressScale}
              rippleScale={motion.rippleScale}
              rippleOpacity={motion.rippleOpacity}
              showRipple={motion.showRipple}
            />
            <ClickCursor
              opacity={motion.cursorOpacity}
              offsetX={motion.cursorOffsetX}
              offsetY={motion.cursorOffsetY}
              scale={motion.cursorScale}
            />
          </div>

          {bottomText ? (
            <div className={styles.bottomText}>{bottomText}</div>
          ) : null}
        </div>
      </AbsoluteFill>
    </div>
  );
};
