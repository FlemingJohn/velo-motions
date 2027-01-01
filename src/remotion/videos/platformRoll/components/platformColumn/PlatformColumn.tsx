import React from "react";
import { PlatformPill } from "../platformPill/PlatformPill";
import type { PlatformColumnProps } from "./PlatformColumn.interface";
import styles from "./PlatformColumn.module.css";

export const PlatformColumn: React.FC<PlatformColumnProps> = ({
  pills,
  textColor,
  primaryColor,
}) => {
  return (
    <div className={styles.column}>
      {pills.map((pill) => (
        <PlatformPill
          key={pill.slotKey}
          pill={pill}
          textColor={textColor}
          primaryColor={primaryColor}
        />
      ))}
    </div>
  );
};
