import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DecodeDropProps } from "./DecodeDrop.interface";
import styles from "./DecodeDrop.module.css";
import { FocusWord } from "./components/focusWord/FocusWord";
import { ScrambleRow } from "./components/scrambleRow/ScrambleRow";
import { useDecodeDrop } from "./useDecodeDrop";

const UPPER_FILTER_ID = "decode-drop-upper-blur";
const LOWER_FILTER_ID = "decode-drop-lower-blur";
const WORD_FILTER_ID = "decode-drop-word-blur";

export const DecodeDrop: React.FC<DecodeDropProps> = ({
  brand,
  sentence,
  focusWord,
}) => {
  const motion = useDecodeDrop(sentence, focusWord);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <svg className={styles.filterDefs} aria-hidden="true">
          <defs>
            <filter
              id={UPPER_FILTER_ID}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation={`${motion.upperRow.blurX} 0`} />
            </filter>
            <filter
              id={LOWER_FILTER_ID}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation={`${motion.lowerRow.blurX} 0`} />
            </filter>
            <filter
              id={WORD_FILTER_ID}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation={`${motion.sentenceBlurX} 0`} />
            </filter>
          </defs>
        </svg>

        <div className={styles.stage}>
          <ScrambleRow
            glyphs={motion.upperRow.glyphs}
            offsetX={motion.upperRow.offsetX}
            offsetY={motion.upperRow.offsetY}
            opacity={motion.upperRow.opacity}
            blurX={motion.upperRow.blurX}
            filterId={UPPER_FILTER_ID}
            color={brand.secondaryTextColor}
          />
          <ScrambleRow
            glyphs={motion.lowerRow.glyphs}
            offsetX={motion.lowerRow.offsetX}
            offsetY={motion.lowerRow.offsetY}
            opacity={motion.lowerRow.opacity}
            blurX={motion.lowerRow.blurX}
            filterId={LOWER_FILTER_ID}
            color={brand.secondaryTextColor}
          />
          <FocusWord
            words={motion.wordStates}
            offsetX={motion.sentenceOffsetX}
            opacity={motion.sentenceOpacity}
            blurX={motion.sentenceBlurX}
            filterId={WORD_FILTER_ID}
            textColor={brand.textColor}
            mutedColor={brand.secondaryTextColor}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
