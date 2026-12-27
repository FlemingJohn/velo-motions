import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ToggleSwitchProps } from "./ToggleSwitch.interface";
import styles from "./ToggleSwitch.module.css";

const KNOB_TRAVEL_PX = 52;

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  progress,
  activeColor,
  accentColor,
  knobStretchX,
  knobScale,
  glowOpacity,
  glowScale,
}) => {
  const clampedFill = Math.max(0, Math.min(1, progress));
  const knobX = progress * KNOB_TRAVEL_PX;

  const wrapRef = useCssVariables<HTMLDivElement>({
    "--active-color": activeColor,
    "--accent-color": accentColor,
    "--fill-opacity": String(clampedFill),
    "--knob-x": `${knobX}px`,
    "--knob-stretch-x": String(knobStretchX),
    "--knob-scale": String(knobScale),
    "--glow-opacity": String(glowOpacity),
    "--glow-scale": String(glowScale),
  });

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.track}>
        <div className={styles.activeFill} />
        <div className={styles.knob} />
      </div>
    </div>
  );
};
