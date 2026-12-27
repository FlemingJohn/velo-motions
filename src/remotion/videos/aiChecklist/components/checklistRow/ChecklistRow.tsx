import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { ChecklistRowProps } from "./ChecklistRow.interface";
import styles from "./ChecklistRow.module.css";

export const ChecklistRow: React.FC<ChecklistRowProps> = ({
  row,
  primaryColor,
  textColor,
  secondaryTextColor,
}) => {
  const rowRef = useCssVariables<HTMLDivElement>({
    "--primary-color": primaryColor,
    "--text-color": textColor,
    "--secondary-color": secondaryTextColor,
    "--row-top": `${row.topPx}px`,
    "--row-opacity": String(row.opacity),
    "--row-y": `${row.offsetY}px`,
    "--row-blur": `${row.blurPx}px`,
    "--title-opacity": String(row.titleOpacity),
    "--check-fill": String(row.checkFill),
    "--check-scale": String(0.75 + 0.25 * row.checkFill),
    "--check-dash": String(row.checkDashOffset),
    "--connector-height": `${row.connectorHeightPx}px`,
    "--connector-scale": String(row.connectorScaleY),
    "--detail-left-opacity": String(row.detailLeftOpacity),
    "--detail-arrow-opacity": String(row.detailRightOpacity * 0.55),
    "--detail-right-opacity": String(row.detailRightOpacity * 0.65),
    "--badge-bg": `rgba(15, 23, 42, ${(0.06 + 0.08 * row.badgeFill).toFixed(3)})`,
    "--badge-opacity": String(0.45 + 0.48 * row.badgeFill),
  });

  return (
    <div ref={rowRef} className={styles.row}>
      <div className={styles.nodeWrap}>
        <div className={styles.circleRing} />
        <div className={styles.circleFill}>
          <svg
            className={styles.checkSvg}
            viewBox="0 0 54 54"
            aria-hidden="true"
          >
            <path className={styles.checkPath} d="M16 27.5L23.5 35L38 20" />
          </svg>
        </div>
        {row.showConnector ? <div className={styles.connector} /> : null}
      </div>

      <div className={styles.content}>
        <div className={styles.title}>{row.title}</div>
        {row.detailLeft ? (
          <div className={styles.detail}>
            <span className={styles.detailLeft}>{row.detailLeft}</span>
            {row.hasArrow ? (
              <>
                <span className={styles.detailArrow}>→</span>
                <span className={styles.detailRight}>{row.detailRight}</span>
              </>
            ) : null}
          </div>
        ) : null}
      </div>

      {row.badge ? <div className={styles.badge}>{row.badge}</div> : null}
    </div>
  );
};
