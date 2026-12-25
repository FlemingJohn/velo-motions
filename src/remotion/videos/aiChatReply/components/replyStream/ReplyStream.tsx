import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { BulletItemState, ReplyStreamProps } from "./ReplyStream.interface";
import styles from "./ReplyStream.module.css";

const BulletRow: React.FC<{ item: BulletItemState }> = ({ item }) => {
  const rowRef = useCssVariables<HTMLLIElement>({
    "--item-opacity": String(item.opacity),
    "--item-settle": String(item.settle),
  });

  if (!item.isVisible) {
    return null;
  }

  return (
    <li ref={rowRef} className={styles.bulletRow}>
      <span className={styles.dot} />
      <span className={styles.bulletText}>{item.visibleText}</span>
    </li>
  );
};

export const ReplyStream: React.FC<ReplyStreamProps> = ({
  brand,
  title,
  bullets,
  closingLine,
  opacity,
  offsetY,
  closingOpacity,
}) => {
  const rowRef = useCssVariables<HTMLDivElement>({
    "--tile-bg": brand.cardColor,
    "--reply-text": brand.textColor,
    "--reply-opacity": String(opacity),
    "--reply-offset-y": `${offsetY}px`,
    "--closing-opacity": String(closingOpacity),
  });

  return (
    <div ref={rowRef} className={styles.row}>
      <div className={styles.logoTile}>
        <BrandLogo brand={brand} size="medium" />
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>{title}</h2>
        <ul className={styles.bulletList}>
          {bullets.map((item, index) => (
            <BulletRow key={index} item={item} />
          ))}
        </ul>
        <p className={styles.closing}>{closingLine}</p>
      </div>
    </div>
  );
};
