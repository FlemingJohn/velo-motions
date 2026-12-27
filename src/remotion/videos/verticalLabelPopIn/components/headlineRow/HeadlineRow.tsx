import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HeadlineWordState } from "../../VerticalLabelPopIn.interface";
import type { HeadlineRowProps } from "./HeadlineRow.interface";
import styles from "./HeadlineRow.module.css";

const HeadlineWord: React.FC<{ state: HeadlineWordState }> = ({ state }) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-opacity": String(state.opacity * state.inkProgress),
    "--word-y": `${state.offsetY}px`,
    "--word-scale": String(state.scale),
    "--word-blur": `${state.blur}px`,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {state.text}
    </span>
  );
};

export const HeadlineRow: React.FC<HeadlineRowProps> = ({ words, color }) => {
  const rowRef = useCssVariables<HTMLDivElement>({
    "--headline-color": color,
  });

  return (
    <div ref={rowRef} className={styles.row}>
      {words.map((word, index) => (
        <HeadlineWord key={`${word.text}-${index}`} state={word} />
      ))}
    </div>
  );
};
