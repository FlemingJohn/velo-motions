import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { PromptInputProps } from "./PromptInput.interface";
import styles from "./PromptInput.module.css";
import { PromptBar } from "./components/promptBar/PromptBar";
import { SendCursor } from "./components/sendCursor/SendCursor";
import { SparkleMark } from "./components/sparkleMark/SparkleMark";
import { usePromptInput } from "./usePromptInput";

export const PromptInput: React.FC<PromptInputProps> = ({
  brand,
  promptPrefix,
  endingWords,
  selectedIndex,
}) => {
  const motion = usePromptInput(promptPrefix, endingWords, selectedIndex);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--cam-x": `${motion.camX}px`,
    "--cam-y": "0px",
    "--cam-scale": String(motion.camScale),
    "--cam-blur": `${motion.camBlur}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        {motion.showHeroSparkle ? (
          <SparkleMark
            variant="hero"
            primaryColor={brand.primaryColor}
            scale={motion.heroScale}
            rotateDeg={motion.heroRotate}
            opacity={motion.heroOpacity}
          />
        ) : (
          <div className={styles.world}>
            <PromptBar
              visiblePrefix={motion.visiblePrefix}
              visibleTypedWord={motion.visibleTypedWord}
              caretVisible={motion.caretVisible}
              showWheel={motion.showWheel}
              wheelItems={motion.wheelItems}
              textColor={brand.textColor}
              primaryColor={brand.primaryColor}
              sendActive={motion.sendActive}
              sendScale={motion.sendScale}
              sendRingProgress={motion.sendRingProgress}
              sendRingOpacity={motion.sendRingOpacity}
            />
            {motion.cursorVisible ? (
              <SendCursor
                offsetX={motion.cursorX}
                offsetY={motion.cursorY}
                scale={motion.cursorScale}
                opacity={motion.cursorOpacity}
              />
            ) : null}
          </div>
        )}
      </AbsoluteFill>
    </div>
  );
};
