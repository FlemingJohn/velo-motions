import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WheelColumnProps, WheelItemState } from "./WheelColumn.interface";
import styles from "./WheelColumn.module.css";

const WheelWord: React.FC<{
  item: WheelItemState;
  color: string;
}> = ({ item, color }) => {
  const wordRef = useCssVariables<HTMLSpanElement>({
    "--word-color": color,
    "--word-x": `${item.offsetX}px`,
    "--word-y": `${item.offsetY}px`,
    "--word-scale": String(item.scale),
    "--word-stretch": String(item.stretchY),
    "--word-opacity": String(item.opacity),
    "--word-blur": `${item.blurPx}px`,
  });

  return (
    <span ref={wordRef} className={styles.word}>
      {item.text}
    </span>
  );
};

export const WheelColumn: React.FC<WheelColumnProps> = ({
  items,
  textColor,
}) => {
  return (
    <div className={styles.column}>
      {items.map((item) => (
        <WheelWord key={item.slotKey} item={item} color={textColor} />
      ))}
    </div>
  );
};
