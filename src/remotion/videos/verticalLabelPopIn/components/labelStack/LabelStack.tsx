import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LabelItemState } from "../../VerticalLabelPopIn.interface";
import type { LabelStackProps } from "./LabelStack.interface";
import styles from "./LabelStack.module.css";

const LabelPill: React.FC<{ item: LabelItemState }> = ({ item }) => {
  const itemRef = useCssVariables<HTMLDivElement>({
    "--item-height": `${item.height}px`,
    "--item-gap-top": `${item.gapTop}px`,
    "--item-opacity": String(item.opacity),
    "--item-y": `${item.offsetY}px`,
    "--item-scale": String(item.scale),
    "--item-blur": `${item.blur}px`,
  });

  const toneClass =
    item.tone === "light"
      ? styles.light
      : item.tone === "accent"
        ? styles.accent
        : styles.primary;

  return (
    <div ref={itemRef} className={styles.itemWrap}>
      <div className={`${styles.pill} ${toneClass}`}>{item.text}</div>
    </div>
  );
};

export const LabelStack: React.FC<LabelStackProps> = ({
  items,
  brand,
  stackMaxWidth,
  stackGap,
}) => {
  const slotRef = useCssVariables<HTMLDivElement>({
    "--stack-max-width": `${stackMaxWidth}px`,
    "--stack-gap": `${stackGap}px`,
    "--card-color": brand.cardColor,
    "--text-color": brand.textColor,
    "--accent-color": brand.accentColor,
    "--primary-color": brand.primaryColor,
  });

  if (items.length === 0) {
    return null;
  }

  return (
    <div ref={slotRef} className={styles.slot}>
      <div className={styles.stack}>
        {items.map((item, index) => (
          <LabelPill key={`${item.text}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
};
