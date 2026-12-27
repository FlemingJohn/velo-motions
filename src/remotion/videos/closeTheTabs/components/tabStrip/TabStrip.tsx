import React from "react";
import { BrowserTab } from "../browserTab/BrowserTab";
import type { TabStripProps } from "./TabStrip.interface";
import styles from "./TabStrip.module.css";

export const TabStrip: React.FC<TabStripProps> = ({
  brand,
  activeTabLabel,
  otherTabs,
}) => {
  return (
    <div className={styles.strip}>
      <div className={styles.trafficLights} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>

      <div className={styles.tabTrack}>
        <BrowserTab variant="active" brand={brand} label={activeTabLabel} />
        {otherTabs.map((tab) =>
          tab.visible ? (
            <BrowserTab
              key={tab.index}
              variant="inactive"
              label={tab.label}
              offsetY={tab.offsetY}
              opacity={tab.opacity}
            />
          ) : null
        )}
      </div>
    </div>
  );
};
