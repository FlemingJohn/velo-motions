import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SideNavProps } from "./SideNav.interface";
import styles from "./SideNav.module.css";

const NAV_WIDTHS = ["wide", "medium", "wide", "short", "medium", "wide"] as const;

export const SideNav: React.FC<SideNavProps> = ({ brand }) => {
  const navRef = useCssVariables<HTMLElement>({
    "--primary-color": brand.primaryColor,
  });

  return (
    <aside ref={navRef} className={styles.nav}>
      <div className={styles.list}>
        {NAV_WIDTHS.map((width, index) => (
          <div key={index} className={styles.row}>
            <span
              className={
                index === 0
                  ? `${styles.icon} ${styles.activeIcon}`
                  : styles.icon
              }
            />
            <span className={`${styles.line} ${styles[width]}`} />
          </div>
        ))}
      </div>

      <div className={styles.bottomCard}>
        <span className={`${styles.line} ${styles.medium}`} />
        <span className={`${styles.line} ${styles.wide}`} />
        <div className={styles.buttonBar} />
      </div>
    </aside>
  );
};
