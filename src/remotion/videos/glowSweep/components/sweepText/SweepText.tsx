import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SweepTextProps } from "./SweepText.interface";
import styles from "./SweepText.module.css";

export const SweepText: React.FC<SweepTextProps> = ({
  text,
  fontSizePx,
  scale,
  inkColor,
  inkMask,
  inkOpacity,
  crestColor,
  crestEdge,
  glowInner,
  glowOuter,
  crestMask,
  crestOpacity,
  bloomColor,
  bloomOpacity,
}) => {
  const wrapperRef = useCssVariables<HTMLDivElement>({
    "--font-size": `${fontSizePx}px`,
    "--text-scale": String(scale),
    "--ink-color": inkColor,
    "--ink-mask": inkMask,
    "--ink-opacity": String(inkOpacity),
    "--crest-color": crestColor,
    "--crest-edge": crestEdge,
    "--glow-inner": glowInner,
    "--glow-outer": glowOuter,
    "--crest-mask": crestMask,
    "--crest-opacity": String(crestOpacity),
    "--bloom-color": bloomColor,
    "--bloom-opacity": String(bloomOpacity),
  });

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <span className={`${styles.layerBase} ${styles.inkLayer}`}>{text}</span>
      <span
        className={`${styles.layerBase} ${styles.bloomLayer}`}
        aria-hidden="true"
      >
        {text}
      </span>
      <span
        className={`${styles.layerBase} ${styles.crestLayer}`}
        aria-hidden="true"
      >
        {text}
      </span>
    </div>
  );
};
