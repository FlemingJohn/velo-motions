import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WordSnapProps } from "./WordSnap.interface";
import styles from "./WordSnap.module.css";
import { SnapWordItem } from "./components/snapWordItem/SnapWordItem";
import { TypingSentence } from "./components/typingSentence/TypingSentence";
import { useWordSnap } from "./useWordSnap";

export const WordSnap: React.FC<WordSnapProps> = ({
  brand,
  beforeSentence,
  afterSentence,
}) => {
  const motion = useWordSnap(beforeSentence, afterSentence);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--exit-x": `${motion.exitOffsetX}px`,
    "--exit-opacity": String(motion.exitOpacity),
  });

  const compactClass = motion.isCompact ? styles.compact : "";

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <svg className={styles.svgDefs} aria-hidden="true">
          <defs>
            <filter
              id="word-snap-exit-blur"
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
            >
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={`${motion.exitBlurX.toFixed(2)} 0`}
              />
            </filter>
          </defs>
        </svg>

        <div className={styles.stage}>
          {motion.showTypingRow ? (
            <TypingSentence
              brand={brand}
              fullText={beforeSentence}
              visibleChars={motion.typedChars}
              blur={motion.entryBlur}
              isCompact={motion.isCompact}
            />
          ) : null}

          {motion.showBeforeScatter ? (
            <div className={`${styles.row} ${compactClass}`}>
              {motion.beforeItems.map((item, index) => (
                <SnapWordItem
                  key={`b-${index}-${item.text}`}
                  text={item.text}
                  offsetX={item.offsetX}
                  offsetY={item.offsetY}
                  opacity={item.opacity}
                  blur={item.blur}
                />
              ))}
            </div>
          ) : null}

          {motion.showAfterRow ? (
            <div
              className={`${styles.row} ${compactClass} ${styles.afterRow} ${
                motion.isExiting ? styles.afterExitBlur : ""
              }`}
            >
              {motion.afterItems.map((item, index) => (
                <SnapWordItem
                  key={`a-${index}-${item.text}`}
                  text={item.text}
                  offsetX={item.offsetX}
                  offsetY={item.offsetY}
                  opacity={item.opacity}
                  blur={item.blur}
                />
              ))}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    </div>
  );
};
