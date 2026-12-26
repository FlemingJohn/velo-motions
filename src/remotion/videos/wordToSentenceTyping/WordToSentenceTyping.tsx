import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WordToSentenceTypingProps } from "./WordToSentenceTyping.interface";
import styles from "./WordToSentenceTyping.module.css";
import { LeadWord } from "./components/leadWord/LeadWord";
import { TypingSentence } from "./components/typingSentence/TypingSentence";
import { useWordToSentenceTyping } from "./useWordToSentenceTyping";

export const WordToSentenceTyping: React.FC<WordToSentenceTypingProps> = ({
  brand,
  leadWord,
  fullSentence,
}) => {
  const motion = useWordToSentenceTyping(leadWord, fullSentence);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--camera-x": `${motion.cameraX}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stageMask}>
          <div className={styles.track}>
            <LeadWord
              chars={motion.chars}
              dots={motion.dots}
              inkColor={brand.textColor}
              inkClipRight={motion.inkClipRight}
              sweepLeftPercent={motion.sweepLeftPercent}
              sweepWidthPercent={motion.sweepWidthPercent}
              sweepOpacity={motion.sweepOpacity}
              sweepVisible={motion.sweepVisible}
            />
            <TypingSentence
              text={motion.visibleContinuation}
              inkColor={brand.textColor}
              caretVisible={motion.caretVisible}
              caretScaleY={motion.caretScaleY}
            />
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
