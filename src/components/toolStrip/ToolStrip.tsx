import React from "react";
import type { ToolStripProps } from "./ToolStrip.interface";
import styles from "./ToolStrip.module.css";

export const ToolStrip: React.FC<ToolStripProps> = ({ items }) => {
  return (
    <section className={styles.strip}>
      {items.map((item) => (
        <div key={item} className={styles.item}>
          {item}
        </div>
      ))}
    </section>
  );
};
