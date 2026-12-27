import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { CloseTheTabsProps } from "./CloseTheTabs.interface";
import styles from "./CloseTheTabs.module.css";
import { TabStrip } from "./components/tabStrip/TabStrip";
import { useCloseTheTabs } from "./useCloseTheTabs";

export const CloseTheTabs: React.FC<CloseTheTabsProps> = ({
  brand,
  activeTabLabel,
  otherTabs,
}) => {
  const motion = useCloseTheTabs(otherTabs);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--cam-x": `${motion.camX}px`,
    "--cam-y": `${motion.camY}px`,
    "--cam-scale": String(motion.camScale),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.window}>
          <TabStrip
            brand={brand}
            activeTabLabel={activeTabLabel}
            otherTabs={motion.tabs}
          />

          <div className={styles.toolbar}>
            <div className={styles.navGroup} aria-hidden="true">
              <svg className={styles.navArrow} viewBox="0 0 32 32" fill="none">
                <path
                  d="M20 8L12 16L20 24"
                  stroke="#9da2ab"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg className={styles.navArrow} viewBox="0 0 32 32" fill="none">
                <path
                  d="M12 8L20 16L12 24"
                  stroke="#b5bac2"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className={styles.addressBar} />
          </div>

          <div className={styles.viewport} />
        </div>
      </AbsoluteFill>
    </div>
  );
};
