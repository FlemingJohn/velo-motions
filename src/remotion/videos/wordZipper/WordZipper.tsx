import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WordZipperProps } from "./WordZipper.interface";
import styles from "./WordZipper.module.css";
import { ZipperWord } from "./components/zipperWord/ZipperWord";
import { useWordZipper } from "./useWordZipper";

export const WordZipper: React.FC<WordZipperProps> = ({ brand, text }) => {
  const motion = useWordZipper(text);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
    "--font-size": `${motion.fontSizePx}px`,
    "--line-x": `${motion.lineOffsetX.toFixed(2)}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.line}>
            {motion.words.map((item) => (
              <ZipperWord
                key={item.id}
                word={item.word}
                offsetX={item.offsetX}
                offsetY={item.offsetY}
                opacity={item.opacity}
                inkMix={item.inkMix}
              />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
