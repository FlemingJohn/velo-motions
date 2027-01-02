import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CircleIntroProps } from "./CircleIntro.interface";
import styles from "./CircleIntro.module.css";
import { CircleBadge } from "./components/circleBadge/CircleBadge";
import { useCircleIntro } from "./useCircleIntro";

export const CircleIntro: React.FC<CircleIntroProps> = ({
  brand,
  introTitle,
  introSubtitle,
  firstLine,
  secondLine,
}) => {
  const motion = useCircleIntro(introTitle, firstLine, secondLine);
  const trimmedSubtitle = introSubtitle?.trim();

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--secondary-text-color": brand.secondaryTextColor,
    "--intro-title-size": `${motion.introTitleSize}px`,
    "--intro-subtitle-size": `${motion.introSubtitleSize}px`,
    "--copy-font-size": `${motion.copyFontSize}px`,
    "--intro-right-x": `${motion.introRightX}px`,
    "--copy-left-x": `${motion.copyLeftX}px`,
    "--intro-title-y": `${motion.introTitleY}px`,
    "--intro-title-opacity": String(motion.introTitleOpacity),
    "--intro-title-blur": `${motion.introTitleBlur}px`,
    "--intro-subtitle-y": `${motion.introSubtitleY}px`,
    "--intro-subtitle-opacity": String(motion.introSubtitleOpacity),
    "--intro-subtitle-blur": `${motion.introSubtitleBlur}px`,
    "--first-y": `${motion.firstY}px`,
    "--first-opacity": String(motion.firstOpacity),
    "--first-blur": `${motion.firstBlur}px`,
    "--second-y": `${motion.secondY}px`,
    "--second-opacity": String(motion.secondOpacity),
    "--second-blur": `${motion.secondBlur}px`,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.introGroup}>
            <h1 className={styles.introTitle}>{introTitle}</h1>
            {trimmedSubtitle ? (
              <p className={styles.introSubtitle}>{trimmedSubtitle}</p>
            ) : null}
          </div>

          <CircleBadge
            brand={brand}
            offsetX={motion.badgeX}
            scale={motion.badgeScale}
            opacity={motion.badgeOpacity}
            blur={motion.badgeBlur}
          />

          <div className={styles.copySlot}>
            <p className={styles.firstLine}>{firstLine}</p>
            <p className={styles.secondLine}>{secondLine}</p>
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
