import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { RollCallProps } from "./RollCall.interface";
import styles from "./RollCall.module.css";
import { AvatarCarousel } from "./components/avatarCarousel/AvatarCarousel";
import { GradientTitle } from "./components/gradientTitle/GradientTitle";
import { useRollCall } from "./useRollCall";

export const RollCall: React.FC<RollCallProps> = ({
  brand,
  topHeadline,
  bottomTitle,
  memberCount = 8,
}) => {
  const motion = useRollCall(memberCount);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--stage-x": `${motion.stageOffsetX}px`,
    "--stage-opacity": String(motion.stageOpacity),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <svg className={styles.svgDefs} aria-hidden="true">
          <defs>
            <filter
              id="roll-call-whip-blur"
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
            >
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={`${motion.whipBlurX.toFixed(2)} 0`}
              />
            </filter>
          </defs>
        </svg>

        <div
          className={`${styles.stage} ${
            motion.isWhipBlurring ? styles.whipBlur : ""
          }`}
        >
          <h1 className={styles.topHeadline}>{topHeadline}</h1>
          <AvatarCarousel brand={brand} cards={motion.cards} />
          <GradientTitle
            brand={brand}
            text={bottomTitle}
            gradientPosition={motion.gradientPosition}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
