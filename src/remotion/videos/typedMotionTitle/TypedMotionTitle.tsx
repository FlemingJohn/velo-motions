import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TypedMotionTitleProps } from "./TypedMotionTitle.interface";
import styles from "./TypedMotionTitle.module.css";
import { TypedLine } from "./components/typedLine/TypedLine";
import { useTypedMotionTitle } from "./useTypedMotionTitle";

export const TypedMotionTitle: React.FC<TypedMotionTitleProps> = ({
  brand,
  text,
}) => {
  const motion = useTypedMotionTitle(text);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <TypedLine
            fullText={motion.fullText}
            visibleText={motion.visibleText}
            fontSizePx={motion.fontSizePx}
            offsetX={motion.offsetX}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
