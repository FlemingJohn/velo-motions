import React from "react";
import { spring } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DashboardGridProps } from "./DashboardGrid.interface";
import styles from "./DashboardGrid.module.css";

const BAR_HEIGHTS = [38, 66, 52, 84, 60, 92, 74];
const ROW_WIDTHS = ["59%", "47%", "65%", "40%"];
const FILLER_COUNT = 8;

const ChartBar: React.FC<{
  targetHeight: number;
  index: number;
  frame: number;
  fps: number;
}> = ({ targetHeight, index, frame, fps }) => {
  const growth = spring({
    frame: frame - 36 - index * 3,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const barRef = useCssVariables<HTMLDivElement>({
    "--bar-height": `${targetHeight * growth}%`,
  });

  const barClass =
    index === 5 ? `${styles.bar} ${styles.activeBar}` : styles.bar;

  return <div ref={barRef} className={barClass} />;
};

const ListItemRow: React.FC<{ width: string; isActive: boolean }> = ({
  width,
  isActive,
}) => {
  const textRef = useCssVariables<HTMLDivElement>({
    "--row-width": width,
  });

  const pillClass = isActive
    ? `${styles.listPill} ${styles.activePill}`
    : styles.listPill;

  return (
    <div className={styles.listRow}>
      <div ref={textRef} className={styles.listText} />
      <div className={pillClass} />
    </div>
  );
};

export const DashboardGrid: React.FC<DashboardGridProps> = ({
  brand,
  frame,
  fps,
}) => {
  const gridRef = useCssVariables<HTMLDivElement>({
    "--primary-color": brand.primaryColor,
    "--accent-color": brand.accentColor,
    "--primary-soft": `${brand.primaryColor}22`,
    "--primary-pill": `${brand.primaryColor}33`,
    "--ring-angle": `${frame * 0.9}deg`,
  });

  return (
    <div ref={gridRef} className={styles.grid}>
      <div className={`${styles.card} ${styles.metricCard}`}>
        <div className={styles.shortLine} />
        <div className={styles.highlightBlock} />
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} />
        </div>
      </div>

      <div className={`${styles.card} ${styles.chartCard}`}>
        {BAR_HEIGHTS.map((height, index) => (
          <ChartBar
            key={index}
            targetHeight={height}
            index={index}
            frame={frame}
            fps={fps}
          />
        ))}
      </div>

      <div className={`${styles.card} ${styles.ringCard}`}>
        <div className={styles.ring} />
      </div>

      <div className={`${styles.card} ${styles.listCard}`}>
        {ROW_WIDTHS.map((width, index) => (
          <ListItemRow key={index} width={width} isActive={index === 0} />
        ))}
      </div>

      {Array.from({ length: FILLER_COUNT }).map((_, index) => (
        <div key={index} className={`${styles.card} ${styles.fillerCard}`}>
          <div className={styles.fillerTitle} />
          <div className={styles.fillerWide} />
          <div className={styles.fillerMedium} />
        </div>
      ))}
    </div>
  );
};
