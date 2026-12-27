import React from "react";
import { AbsoluteFill } from "remotion";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AiChecklistProps } from "./AiChecklist.interface";
import styles from "./AiChecklist.module.css";
import { ChecklistRow } from "./components/checklistRow/ChecklistRow";
import { ChecklistSummary } from "./components/checklistSummary/ChecklistSummary";
import { useAiChecklist } from "./useAiChecklist";

export const AiChecklist: React.FC<AiChecklistProps> = ({
  brand,
  headerText,
  steps,
  summaryText,
}) => {
  const motion = useAiChecklist(steps, summaryText);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--logo-x": `${motion.logoX}px`,
    "--logo-y": `${motion.logoY}px`,
    "--logo-scale": String(motion.logoScale),
    "--logo-blur": `${motion.logoBlur}px`,
    "--header-y": `${motion.headerY}px`,
    "--header-opacity": String(motion.headerOpacity),
    "--header-blur": `${motion.headerBlur}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.logoWrap}>
            <BrandLogo brand={brand} size="large" />
          </div>

          <div className={styles.headerText}>{headerText}</div>

          <div className={styles.rowsWrap}>
            {motion.rows.map((row) => (
              <ChecklistRow
                key={row.index}
                row={row}
                primaryColor={brand.primaryColor}
                textColor={brand.textColor}
                secondaryTextColor={brand.secondaryTextColor}
              />
            ))}
          </div>

          <ChecklistSummary
            words={motion.summaryWords}
            textColor={brand.textColor}
            visible={motion.showSummary}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
