import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ActionButtonProps } from "./ActionButton.interface";
import styles from "./ActionButton.module.css";

export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  primaryColor,
  accentColor,
  opacity,
  offsetY,
  scale,
  rippleScale,
  rippleOpacity,
  showRipple,
}) => {
  const wrapperRef = useCssVariables<HTMLDivElement>({
    "--primary-color": primaryColor,
    "--accent-color": accentColor,
    "--button-shadow": `${primaryColor}88`,
    "--button-opacity": String(opacity),
    "--button-offset-y": `${offsetY}px`,
    "--button-scale": String(scale),
    "--ripple-scale": String(rippleScale),
    "--ripple-opacity": String(rippleOpacity),
  });

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      {showRipple ? <div className={styles.ripple} /> : null}
      <div className={styles.button}>{label}</div>
    </div>
  );
};
