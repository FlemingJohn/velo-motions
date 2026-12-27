import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { SnapLetter } from "../snapLetter/SnapLetter";
import type { SnapWordProps } from "./SnapWord.interface";
import styles from "./SnapWord.module.css";

export const SnapWord: React.FC<SnapWordProps> = ({ brand, letters }) => {
  const wordRef = useCssVariables<HTMLDivElement>({
    "--text-color": brand.textColor,
  });

  const isCompact = letters.length > 12;

  return (
    <div
      ref={wordRef}
      className={`${styles.word} ${isCompact ? styles.compact : ""}`}
    >
      {letters.map((item, index) => (
        <SnapLetter
          key={`${index}-${item.char}`}
          char={item.char}
          offsetX={item.offsetX}
          offsetY={item.offsetY}
          rotate={item.rotate}
          scale={item.scale}
          opacity={item.opacity}
          blur={item.blur}
          isKeystoneDropping={item.isKeystoneDropping}
        />
      ))}
    </div>
  );
};
