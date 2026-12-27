import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ButtonWordProps } from "./ButtonWord.interface";
import styles from "./ButtonWord.module.css";
import { ButtonCursor } from "./components/buttonCursor/ButtonCursor";
import { SentenceLine } from "./components/sentenceLine/SentenceLine";
import { useButtonWord } from "./useButtonWord";

export const ButtonWord: React.FC<ButtonWordProps> = ({
  brand,
  beforeWord,
  buttonWord,
  afterWord,
}) => {
  const motion = useButtonWord(beforeWord, afterWord);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--cam-x": `${motion.camX}px`,
    "--cam-y": `${motion.camY}px`,
    "--cam-scale": String(motion.camScale),
    "--cam-blur": `${motion.camBlur}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.world}>
          <SentenceLine
            prefixWords={motion.prefixWords}
            buttonWord={buttonWord}
            afterWord={afterWord}
            textColor={brand.textColor}
            primaryColor={brand.primaryColor}
            buttonOpacity={motion.buttonOpacity}
            buttonScale={motion.buttonScale}
            buttonActive={motion.buttonActive}
            afterOpacity={motion.afterOpacity}
            rippleProgress={motion.rippleProgress}
            rippleOpacity={motion.rippleOpacity}
          />
          <ButtonCursor
            offsetX={motion.cursorX}
            offsetY={motion.cursorY}
            scale={motion.cursorScale}
            opacity={motion.cursorOpacity}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
