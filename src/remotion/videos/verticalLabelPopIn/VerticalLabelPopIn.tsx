import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { VerticalLabelPopInProps } from "./VerticalLabelPopIn.interface";
import styles from "./VerticalLabelPopIn.module.css";
import { HeadlineRow } from "./components/headlineRow/HeadlineRow";
import { LabelStack } from "./components/labelStack/LabelStack";
import { useVerticalLabelPopIn } from "./useVerticalLabelPopIn";

export const VerticalLabelPopIn: React.FC<VerticalLabelPopInProps> = ({
  brand,
  headline,
  labels,
}) => {
  const motion = useVerticalLabelPopIn(headline, labels);

  const rootRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--stage-y": `${motion.stageOffsetY}px`,
    "--stage-opacity": String(motion.stageOpacity),
    "--stage-blur": `${motion.stageBlur}px`,
  });

  return (
    <div ref={rootRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <HeadlineRow words={motion.words} color={brand.textColor} />
          <LabelStack
            items={motion.labelItems}
            brand={brand}
            stackMaxWidth={motion.stackMaxWidth}
            stackGap={motion.stackGap}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
