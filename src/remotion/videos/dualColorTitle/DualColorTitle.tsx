import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DualColorTitleProps } from "./DualColorTitle.interface";
import styles from "./DualColorTitle.module.css";
import { TitleWord } from "./components/titleWord/TitleWord";
import { useDualColorTitle } from "./useDualColorTitle";

export const DualColorTitle: React.FC<DualColorTitleProps> = ({
  brand,
  leadText,
  accentText,
}) => {
  const motion = useDualColorTitle(leadText, accentText);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--secondary-color": brand.secondaryTextColor,
    "--primary-color": brand.primaryColor,
    "--title-size": `${motion.fontSizePx}px`,
    "--stage-scale": motion.stageScale.toFixed(4),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.line}>
            {motion.words.map((item, index) => (
              <TitleWord
                key={`${item.role}-${index}-${item.text}`}
                text={item.text}
                role={item.role}
                offsetY={item.offsetY}
                opacity={item.opacity}
                colorMix={item.colorMix}
              />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
