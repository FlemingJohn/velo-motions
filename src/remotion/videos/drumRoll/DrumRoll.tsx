import React, { useId } from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DrumRollProps } from "./DrumRoll.interface";
import styles from "./DrumRoll.module.css";
import { DrumCard } from "./components/drumCard/DrumCard";
import { HeadlineHalf } from "./components/headlineHalf/HeadlineHalf";
import { useDrumRoll } from "./useDrumRoll";

export const DrumRoll: React.FC<DrumRollProps> = ({
  brand,
  leftText,
  rightText,
  items,
  selectedIndex,
}) => {
  const rawId = useId();
  const filterId = `drum-whip-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const motion = useDrumRoll(items, selectedIndex);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--drum-width": `${motion.drumSlotWidth}px`,
    "--drum-opacity": String(motion.drumOpacity),
    "--drum-enter-ry": `${motion.drumEnterRotateY}deg`,
    "--drum-enter-scale": String(motion.drumEnterScale),
    "--exit-x": `${motion.exitOffsetX}px`,
    "--exit-opacity": String(motion.exitOpacity),
    "--exit-filter": motion.exitBlurX > 0.3 ? `url(#${filterId})` : "none",
  });

  return (
    <div ref={rootRef}>
      <svg className={styles.filterDefs} aria-hidden="true">
        <defs>
          <filter
            id={filterId}
            x="-40%"
            y="-20%"
            width="180%"
            height="140%"
          >
            <feGaussianBlur stdDeviation={`${motion.exitBlurX.toFixed(2)} 0`} />
          </filter>
        </defs>
      </svg>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.motionWrap}>
          <div className={styles.row}>
            <HeadlineHalf
              text={leftText}
              align="right"
              color={brand.textColor}
              opacity={motion.headlineOpacity}
              blur={motion.headlineBlur}
              offsetX={motion.leftHeadlineOffsetX}
            />
            <div className={styles.drumSlot}>
              <div className={styles.drumInner}>
                {motion.cards.map((card) => (
                  <DrumCard key={card.key} brand={brand} state={card} />
                ))}
              </div>
            </div>
            <HeadlineHalf
              text={rightText}
              align="left"
              color={brand.textColor}
              opacity={motion.headlineOpacity}
              blur={motion.headlineBlur}
              offsetX={motion.rightHeadlineOffsetX}
            />
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
