import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type {
  ChecklistSummaryProps,
  SummaryWordState,
} from "./ChecklistSummary.interface";
import styles from "./ChecklistSummary.module.css";

const SummaryWord: React.FC<{ state: SummaryWordState }> = ({ state }) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-opacity": String(state.opacity),
    "--word-y": `${state.offsetY}px`,
    "--word-blur": `${state.blurPx}px`,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {state.word}
    </span>
  );
};

export const ChecklistSummary: React.FC<ChecklistSummaryProps> = ({
  words,
  textColor,
  visible,
}) => {
  const summaryRef = useCssVariables<HTMLDivElement>({
    "--summary-color": textColor,
  });

  if (!visible) {
    return null;
  }

  return (
    <div ref={summaryRef} className={styles.summary}>
      {words.map((state, index) => (
        <SummaryWord key={`${index}-${state.word}`} state={state} />
      ))}
    </div>
  );
};
