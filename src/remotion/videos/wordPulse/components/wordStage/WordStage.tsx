import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WordStageProps } from "./WordStage.interface";
import styles from "./WordStage.module.css";

export const WordStage: React.FC<WordStageProps> = ({
  backgroundColor,
  spotlightScale,
  children,
}) => {
  const stageRef = useCssVariables<HTMLDivElement>({
    "--stage-bg": backgroundColor,
    "--spotlight-scale": String(spotlightScale),
  });

  return (
    <div ref={stageRef} className={styles.stage}>
      <div className={styles.spotlight} aria-hidden="true" />
      <div className={styles.content}>{children}</div>
    </div>
  );
};
