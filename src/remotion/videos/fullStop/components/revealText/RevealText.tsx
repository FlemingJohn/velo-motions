import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { MorphDot } from "../morphDot/MorphDot";
import type { RevealTextProps } from "./RevealText.interface";
import styles from "./RevealText.module.css";

function splitTrailingPeriod(value: string) {
  const trimmed = value.trim();
  if (trimmed.endsWith(".")) {
    return trimmed.slice(0, -1);
  }
  return trimmed;
}

export const RevealText: React.FC<RevealTextProps> = ({
  text,
  textColor,
  sharpStart,
  sharpEnd,
  blurStart,
  blurEnd,
  blurOpacity,
  periodOpacity,
  showSettleDot,
  settleDotWidth,
  settleDotHeight,
  settleDotOffsetX,
  settleDotOffsetY,
  settleDotBlur,
  settleDotOpacity,
}) => {
  const bodyText = splitTrailingPeriod(text);

  const containerRef = useCssVariables<HTMLDivElement>({
    "--text-color": textColor,
    "--sharp-start": `${sharpStart}%`,
    "--sharp-end": `${sharpEnd}%`,
    "--blur-start": `${blurStart}%`,
    "--blur-end": `${blurEnd}%`,
    "--blur-opacity": String(blurOpacity),
    "--period-opacity": String(periodOpacity),
  });

  return (
    <div ref={containerRef} className={styles.container}>
      <span className={styles.bodyWrapper}>
        <span className={styles.blurBody} aria-hidden="true">
          {bodyText}
        </span>
        <span className={styles.sharpBody}>{bodyText}</span>
      </span>
      <span className={styles.periodAnchor}>
        <span className={styles.period}>.</span>
        {showSettleDot ? (
          <MorphDot
            width={settleDotWidth}
            height={settleDotHeight}
            offsetX={settleDotOffsetX}
            offsetY={settleDotOffsetY}
            blur={settleDotBlur}
            opacity={settleDotOpacity}
            color={textColor}
            placement="anchor"
          />
        ) : null}
      </span>
    </div>
  );
};
