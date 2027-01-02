import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HeadlineWordState, WelcomeRingProps } from "./WelcomeRing.interface";
import styles from "./WelcomeRing.module.css";
import { AvatarTile } from "./components/avatarTile/AvatarTile";
import { useWelcomeRing } from "./useWelcomeRing";

const HeadlineWord: React.FC<Omit<HeadlineWordState, "key">> = ({
  word,
  opacity,
  blurValue,
  offsetY,
}) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-opacity": String(opacity),
    "--word-y": `${offsetY}px`,
    "--word-blur": blurValue,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {word}
    </span>
  );
};

export const WelcomeRing: React.FC<WelcomeRingProps> = ({
  brand,
  headline,
  avatarCount = 18,
}) => {
  const motion = useWelcomeRing(headline, avatarCount);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--card-color": brand.cardColor,
    "--accent-color": brand.accentColor,
    "--headline-size": `${motion.headlineSizePx}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.ringAnchor} aria-hidden="true">
            {motion.tiles.map((tile) => (
              <AvatarTile
                key={tile.key}
                x={tile.x}
                y={tile.y}
                scale={tile.scale}
                opacity={tile.opacity}
                blurValue={tile.blurValue}
                zIndex={tile.zIndex}
                tone={tile.tone}
                variant={tile.variant}
                cardColor={brand.cardColor}
                accentColor={brand.accentColor}
              />
            ))}
          </div>

          <div className={styles.headlineWrap}>
            <h1 className={styles.headline}>
              {motion.words.map((item) => (
                <HeadlineWord
                  key={item.key}
                  word={item.word}
                  opacity={item.opacity}
                  blurValue={item.blurValue}
                  offsetY={item.offsetY}
                />
              ))}
            </h1>
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
