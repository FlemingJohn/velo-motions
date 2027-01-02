import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type {
  ExpandLineProps,
  LeadLetterState,
  RestWordState,
} from "./ExpandLine.interface";
import styles from "./ExpandLine.module.css";

const LeadChar: React.FC<LeadLetterState> = ({ char, color }) => {
  const charRef = useCssVariables<HTMLSpanElement>({
    "--char-color": color,
  });

  return (
    <span ref={charRef} className={styles.leadChar}>
      {char}
    </span>
  );
};

const RestWord: React.FC<RestWordState> = ({
  text,
  color,
  clipRight,
  offsetXEm,
  opacity,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-color": color,
    "--word-opacity": String(opacity),
    "--word-clip-right": `${clipRight.toFixed(2)}%`,
    "--word-offset-x": `${offsetXEm.toFixed(4)}em`,
  });

  return (
    <span ref={wordRef} className={styles.restWord}>
      {text}
    </span>
  );
};

export const ExpandLine: React.FC<ExpandLineProps> = ({
  brand,
  leadLetters,
  leadScale,
  leadClipRight,
  lineShiftEm,
  restShiftEm,
  fontSize,
  restWords,
}) => {
  const lineRef = useCssVariables<HTMLDivElement>({
    "--text-color": brand.textColor,
    "--line-font-size": `${fontSize.toFixed(2)}px`,
    "--line-shift-x": `${lineShiftEm.toFixed(4)}em`,
    "--lead-scale": leadScale.toFixed(4),
    "--lead-clip-right": `${leadClipRight.toFixed(2)}%`,
    "--rest-shift-x": `${restShiftEm.toFixed(4)}em`,
  });

  return (
    <div ref={lineRef} className={styles.line}>
      <span className={styles.leadWord}>
        {leadLetters.map((letter, index) => (
          <LeadChar
            key={`lead-${index}-${letter.char}`}
            char={letter.char}
            color={letter.color}
          />
        ))}
      </span>

      {restWords.length > 0 ? (
        <span className={styles.restGroup}>
          {restWords.map((word, index) => (
            <RestWord
              key={`rest-${index}-${word.text}`}
              text={word.text}
              color={word.color}
              clipRight={word.clipRight}
              offsetXEm={word.offsetXEm}
              opacity={word.opacity}
            />
          ))}
        </span>
      ) : null}
    </div>
  );
};
