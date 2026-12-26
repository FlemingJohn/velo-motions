import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { HighlightSweep } from "../highlightSweep/HighlightSweep";
import type {
  EllipsisDotState,
  LeadCharState,
  LeadWordProps,
} from "./LeadWord.interface";
import styles from "./LeadWord.module.css";

const LeadChar: React.FC<{ state: LeadCharState }> = ({ state }) => {
  const charRef = useCssVariables<HTMLSpanElement>({
    "--char-y": `${state.offsetY}px`,
    "--char-opacity": String(state.opacity),
  });

  return (
    <span ref={charRef} className={styles.char}>
      {state.char}
    </span>
  );
};

const EllipsisDot: React.FC<{ state: EllipsisDotState }> = ({ state }) => {
  const dotRef = useCssVariables<HTMLSpanElement>({
    "--dot-y": `${state.offsetY}px`,
    "--dot-scale": String(state.scale),
    "--dot-opacity": String(state.opacity),
  });

  return <span ref={dotRef} className={styles.dot} />;
};

export const LeadWord: React.FC<LeadWordProps> = ({
  chars,
  dots,
  inkColor,
  inkClipRight,
  sweepLeftPercent,
  sweepWidthPercent,
  sweepOpacity,
  sweepVisible,
}) => {
  const wrapRef = useCssVariables<HTMLSpanElement>({
    "--ink-color": inkColor,
    "--ink-clip-right": `${inkClipRight}%`,
  });

  return (
    <span ref={wrapRef} className={styles.wrap}>
      <span className={styles.wordBox}>
        <span className={styles.wordMuted}>
          {chars.map((state, index) => (
            <LeadChar key={index} state={state} />
          ))}
        </span>

        <span className={styles.wordInk} aria-hidden="true">
          {chars.map((state, index) => (
            <LeadChar key={index} state={state} />
          ))}
        </span>

        <span className={styles.ellipsis} aria-hidden="true">
          {dots.map((state, index) => (
            <EllipsisDot key={index} state={state} />
          ))}
        </span>

        <HighlightSweep
          inkColor={inkColor}
          leftPercent={sweepLeftPercent}
          widthPercent={sweepWidthPercent}
          opacity={sweepOpacity}
          visible={sweepVisible}
        />
      </span>
    </span>
  );
};
