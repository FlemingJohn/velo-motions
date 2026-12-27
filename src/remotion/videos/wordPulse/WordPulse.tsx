import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WordPulseProps } from "./WordPulse.interface";
import styles from "./WordPulse.module.css";
import { PulseWord } from "./components/pulseWord/PulseWord";
import { WordStage } from "./components/wordStage/WordStage";
import { useWordPulse } from "./useWordPulse";

export const WordPulse: React.FC<WordPulseProps> = ({ brand, words }) => {
  const motion = useWordPulse(words, brand.textColor);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <WordStage
          backgroundColor={brand.backgroundColor}
          spotlightScale={motion.spotlightScale}
        >
          <PulseWord
            word={motion.word}
            fontSizePx={motion.fontSizePx}
            scale={motion.scale}
            blurPx={motion.blurPx}
            opacity={motion.opacity}
            inkGradient={motion.inkGradient}
          />
        </WordStage>
      </AbsoluteFill>
    </div>
  );
};
