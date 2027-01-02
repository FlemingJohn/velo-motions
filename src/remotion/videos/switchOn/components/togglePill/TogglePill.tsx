import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TogglePillProps } from "./TogglePill.interface";
import styles from "./TogglePill.module.css";

const KNOB_TRAVEL_PX = 66;

export const TogglePill: React.FC<TogglePillProps> = ({
  progress,
  fillProgress,
  knobStretchX,
  pillScale,
  glowOpacity,
  glowScale,
}) => {
  const wrapRef = useCssVariables<HTMLDivElement>({
    "--fill-opacity": String(fillProgress),
    "--knob-x": `${progress * KNOB_TRAVEL_PX}px`,
    "--knob-stretch-x": String(knobStretchX),
    "--pill-scale": String(pillScale),
    "--glow-opacity": String(glowOpacity),
    "--glow-scale": String(glowScale),
  });

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div className={styles.halo} aria-hidden="true" />
      <div className={styles.track}>
        <div className={styles.activeFill} />
        <div className={styles.knob} />
      </div>
    </div>
  );
};
