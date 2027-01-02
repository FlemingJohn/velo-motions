import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type {
  LeadWordMotion,
  SpotlightTextBlockProps,
} from "./SpotlightTextBlock.interface";
import styles from "./SpotlightTextBlock.module.css";
import { HighlightPill } from "./components/highlightPill/HighlightPill";
import { useSpotlightTextBlock } from "./useSpotlightTextBlock";

const LeadWord: React.FC<LeadWordMotion> = ({ text, offsetY, opacity }) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-y": `${offsetY}px`,
    "--word-opacity": String(opacity),
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {text}
    </span>
  );
};

export const SpotlightTextBlock: React.FC<SpotlightTextBlockProps> = ({
  brand,
  leadText,
  highlightWord,
}) => {
  const motion = useSpotlightTextBlock(leadText, highlightWord);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--primary-color": brand.primaryColor,
    "--stage-x": `${motion.stageDriftX}px`,
    "--stage-y": `${motion.stageDriftY}px`,
    "--stage-scale": String(motion.stageScale),
  });

  const lineClass = motion.isCompact
    ? `${styles.line} ${styles.compact}`
    : styles.line;

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={lineClass}>
            {motion.leadItems.map((item, index) => (
              <LeadWord
                key={`${index}-${item.text}`}
                text={item.text}
                offsetY={item.offsetY}
                opacity={item.opacity}
              />
            ))}
            <HighlightPill
              word={highlightWord}
              offsetY={motion.pillOffsetY}
              scale={motion.pillScale}
              tintOpacity={motion.pillTint}
              shadowOpacity={motion.pillShadowOpacity}
            />
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
