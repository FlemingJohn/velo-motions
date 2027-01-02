import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { WallPanelProps } from "./WallPanel.interface";
import styles from "./WallPanel.module.css";

function renderPanelIcon(index: number) {
  if (index === 0) {
    return (
      <svg
        className={styles.iconSvg}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.45}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
        <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
        <line x1="10" y1="9.5" x2="10" y2="20" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg
        className={styles.iconSvg}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.45}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="8.5 7 3.5 12 8.5 17" />
        <polyline points="15.5 7 20.5 12 15.5 17" />
        <line x1="13.5" y1="5.5" x2="10.5" y2="18.5" />
      </svg>
    );
  }

  return (
    <svg
      className={styles.iconSvg}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4.5v10.5" />
      <polyline points="7.5 9 12 4.5 16.5 9" />
      <path d="M4.5 15.5v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2.5" />
    </svg>
  );
}

export const WallPanel: React.FC<WallPanelProps> = ({
  panel,
  cardColor,
  textColor,
  secondaryTextColor,
}) => {
  const columnRef = useCssVariables<HTMLDivElement>({
    "--column-width": `${panel.columnWidthPx}px`,
    "--column-offset-x": `${panel.columnOffsetXPx}px`,
    "--column-offset-y": `${panel.columnOffsetYPx}px`,
    "--hero-height": `${panel.heroHeightPx}px`,
    "--extra-tile-height": `${panel.extraTileHeightPx}px`,
    "--tile-radius": `${panel.tileRadiusPx}px`,
    "--tile-offset-inner": `${panel.innerTileOffsetPx}px`,
    "--tile-offset-outer": `${panel.outerTileOffsetPx}px`,
    "--extra-tile-opacity": String(panel.extraTileOpacity),
    "--muted-tint-opacity": String(panel.mutedTintOpacity),
    "--content-opacity": String(panel.contentOpacity),
    "--content-offset-y": `${panel.contentOffsetYPx}px`,
    "--label-offset-y": `${panel.labelOffsetYPx}px`,
    "--icon-opacity": String(panel.iconOpacity),
    "--stripe-scale-x": String(panel.stripeScaleX),
    "--card-color": cardColor,
    "--text-color": textColor,
    "--muted-text-color": secondaryTextColor,
  });

  return (
    <div ref={columnRef} className={styles.column}>
      <div
        className={`${styles.tile} ${styles.extraTile} ${styles.extraTileOuter} ${styles.tileAboveOuter}`}
      />
      <div
        className={`${styles.tile} ${styles.extraTile} ${styles.tileAboveInner}`}
      />
      <div className={`${styles.tile} ${styles.heroTile}`}>
        <div className={styles.mutedTint} />
        <div className={styles.content}>
          <div className={styles.accentRow}>
            <span className={styles.iconWrap}>
              {renderPanelIcon(panel.index)}
            </span>
            <span className={styles.stripe} />
          </div>
          <div className={styles.labelMask}>
            <span className={styles.label}>{panel.label}</span>
          </div>
        </div>
      </div>
      <div
        className={`${styles.tile} ${styles.extraTile} ${styles.tileBelowInner}`}
      />
      <div
        className={`${styles.tile} ${styles.extraTile} ${styles.extraTileOuter} ${styles.tileBelowOuter}`}
      />
    </div>
  );
};
