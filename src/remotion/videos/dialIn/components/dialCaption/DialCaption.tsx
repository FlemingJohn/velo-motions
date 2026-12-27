import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CaptionWordState } from "../../DialIn.interface";
import type { DialCaptionProps } from "./DialCaption.interface";
import styles from "./DialCaption.module.css";

const useSafeLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface WordSpanProps {
  word: CaptionWordState;
}

const WordSpan: React.FC<WordSpanProps> = ({ word }) => {
  const ref = useCssVariables<HTMLSpanElement>({
    "--word-opacity": String(word.opacity),
    "--word-blur": `${word.blurPx}px`,
    "--word-color-mix": String(word.colorMix),
  });

  return (
    <span ref={ref} className={styles.wordSlot}>
      <span className={styles.wordBase}>{word.text}</span>
      <span className={styles.wordCrisp} aria-hidden="true">
        {word.text}
      </span>
    </span>
  );
};

export const DialCaption: React.FC<DialCaptionProps> = ({
  targetLabel,
  prefixWords,
  suffixWords,
  visible,
  landProgress,
  landOffsetY,
  landScale,
  fontSizePx,
  textColor,
  mutedColor,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLSpanElement>(null);
  const [centerDeltaX, setCenterDeltaX] = useState(0);

  useSafeLayoutEffect(() => {
    const row = rowRef.current;
    const target = targetRef.current;
    if (!row || !target) {
      return;
    }

    const rowCenter = row.offsetWidth / 2;
    const targetCenter = target.offsetLeft + target.offsetWidth / 2;
    const nextDelta = rowCenter - targetCenter;
    if (Math.abs(nextDelta - centerDeltaX) > 0.5) {
      setCenterDeltaX(nextDelta);
    }
  });

  const remaining = 1 - landProgress;
  const offsetX = centerDeltaX * remaining;
  const offsetY = landOffsetY * remaining;
  const scale = 1 + (landScale - 1) * remaining;

  const containerRef = useCssVariables<HTMLDivElement>({
    "--caption-visible": visible ? "1" : "0",
    "--caption-font-size": `${fontSizePx}px`,
    "--text-color": textColor,
    "--muted-color": mutedColor,
    "--target-offset-x": `${offsetX}px`,
    "--target-offset-y": `${offsetY}px`,
    "--target-scale": String(scale),
  });

  return (
    <div ref={containerRef} className={styles.container}>
      <div ref={rowRef} className={styles.row}>
        {prefixWords.map((word, index) => (
          <WordSpan key={`prefix-${index}-${word.text}`} word={word} />
        ))}
        <span ref={targetRef} className={styles.targetNumber}>
          {targetLabel}
        </span>
        {suffixWords.map((word, index) => (
          <WordSpan key={`suffix-${index}-${word.text}`} word={word} />
        ))}
      </div>
    </div>
  );
};
