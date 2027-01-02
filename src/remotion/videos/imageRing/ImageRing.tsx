import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HeadlineWordState, ImageRingProps } from "./ImageRing.interface";
import styles from "./ImageRing.module.css";
import { RingTile } from "./components/ringTile/RingTile";
import { useImageRing } from "./useImageRing";

const HeadlineWord: React.FC<Omit<HeadlineWordState, "key">> = ({
  word,
  opacity,
  crisp,
  offsetY,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-opacity": String(opacity),
    "--word-crisp": String(crisp),
    "--word-muted-opacity": String(1 - crisp),
    "--word-y": `${offsetY}px`,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      <span className={styles.wordMuted}>{word}</span>
      <span className={styles.wordCrisp} aria-hidden="true">
        {word}
      </span>
    </span>
  );
};

export const ImageRing: React.FC<ImageRingProps> = ({ brand, text }) => {
  const motion = useImageRing(text);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--muted-color": brand.secondaryTextColor,
    "--ring-slide-x": `${motion.ringSlideX}px`,
    "--headline-size": `${motion.headlineSizePx}px`,
    "--headline-opacity": String(motion.headlineOpacity),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.lockup}>
          <div className={styles.ringSlot}>
            <div className={styles.ringStage}>
              <div className={styles.ringAnchor}>
                {motion.tiles.map((tile) => (
                  <RingTile
                    key={tile.key}
                    icon={tile.icon}
                    x={tile.x}
                    y={tile.y}
                    z={tile.z}
                    scale={tile.scale}
                    opacity={tile.opacity}
                    iconOpacity={tile.iconOpacity}
                    zIndex={tile.zIndex}
                    shadowAlpha={tile.shadowAlpha}
                    cardColor={brand.cardColor}
                    textColor={brand.textColor}
                  />
                ))}
              </div>
            </div>
          </div>

          <h1 className={styles.headline}>
            {motion.words.map((item) => (
              <HeadlineWord
                key={item.key}
                word={item.word}
                opacity={item.opacity}
                crisp={item.crisp}
                offsetY={item.offsetY}
              />
            ))}
          </h1>
        </div>
      </AbsoluteFill>
    </div>
  );
};
