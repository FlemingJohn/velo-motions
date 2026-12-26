import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { MorphDotProps } from "./MorphDot.interface";
import styles from "./MorphDot.module.css";

export const MorphDot: React.FC<MorphDotProps> = ({
  width,
  height,
  offsetX,
  offsetY,
  blur,
  opacity,
  color,
  placement,
}) => {
  const dotRef = useCssVariables<HTMLDivElement>({
    "--dot-width": `${width}px`,
    "--dot-height": `${height}px`,
    "--dot-x": `${offsetX}px`,
    "--dot-y": `${offsetY}px`,
    "--dot-blur": `${blur}px`,
    "--dot-opacity": String(opacity),
    "--dot-color": color,
  });

  const placementClass = placement === "canvas" ? styles.canvas : styles.anchor;

  return <div ref={dotRef} className={`${styles.dot} ${placementClass}`} />;
};
