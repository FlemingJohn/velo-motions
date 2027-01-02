import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SnapExpandProps } from "./SnapExpand.interface";
import styles from "./SnapExpand.module.css";
import { ExpandLine } from "./components/expandLine/ExpandLine";
import { useSnapExpand } from "./useSnapExpand";

export const SnapExpand: React.FC<SnapExpandProps> = ({
  brand,
  leadWord,
  restText,
}) => {
  const motion = useSnapExpand(brand, leadWord, restText);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <ExpandLine
            brand={brand}
            leadLetters={motion.leadLetters}
            leadScale={motion.leadScale}
            leadClipRight={motion.leadClipRight}
            lineShiftEm={motion.lineShiftEm}
            restShiftEm={motion.restShiftEm}
            fontSize={motion.fontSize}
            restWords={motion.restWords}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
