import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LetterSnapProps } from "./LetterSnap.interface";
import styles from "./LetterSnap.module.css";
import { SnapWord } from "./components/snapWord/SnapWord";
import { useLetterSnap } from "./useLetterSnap";

export const LetterSnap: React.FC<LetterSnapProps> = ({
  brand,
  word,
  caption,
}) => {
  const motion = useLetterSnap(word);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--secondary-text-color": brand.secondaryTextColor,
    "--caption-opacity": String(motion.captionOpacity),
    "--caption-offset-y": `${motion.captionOffsetY}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <svg className={styles.svgDefs} aria-hidden="true">
          <defs>
            <filter
              id="letter-snap-keystone-blur"
              x="-50%"
              y="-150%"
              width="200%"
              height="400%"
            >
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={`0 ${motion.keystoneBlurY.toFixed(2)}`}
              />
            </filter>
          </defs>
        </svg>

        <div className={styles.stage}>
          <SnapWord brand={brand} letters={motion.letters} />
          {caption ? <div className={styles.caption}>{caption}</div> : null}
        </div>
      </AbsoluteFill>
    </div>
  );
};
