import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HookTextPopProps } from "./HookTextPop.interface";
import styles from "./HookTextPop.module.css";
import { PopPhrase } from "./components/popPhrase/PopPhrase";
import { useHookTextPop } from "./useHookTextPop";

export const HookTextPop: React.FC<HookTextPopProps> = ({
  brand,
  leadText,
  tailText,
}) => {
  const motion = useHookTextPop(leadText, tailText);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--secondary-color": brand.secondaryTextColor,
    "--line-font-size": `${motion.fontSize}px`,
    "--line-shift-x": `${motion.lineShiftX.toFixed(2)}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.line}>
          {motion.hasLead ? (
            <span className={styles.leadGroup}>
              <span className={styles.leadVisible}>{motion.visibleLead}</span>
              <span className={styles.leadHidden}>{motion.hiddenLead}</span>
            </span>
          ) : null}
          <PopPhrase words={motion.tailWords} hasLead={motion.hasLead} />
        </div>
      </AbsoluteFill>
    </div>
  );
};
