import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { FloatingCard } from "../floatingCard/FloatingCard";
import type { DashboardBoardProps } from "./DashboardBoard.interface";
import styles from "./DashboardBoard.module.css";

const BAR_HEIGHTS = [36, 72, 54, 88, 62, 78, 48];

const BarItem: React.FC<{ percent: number; active: boolean }> = ({
  percent,
  active,
}) => {
  const barRef = useCssVariables<HTMLDivElement>({
    "--bar-h": `${percent}%`,
  });

  return (
    <div
      ref={barRef}
      className={active ? `${styles.bar} ${styles.barActive}` : styles.bar}
    />
  );
};

const CardHeader: React.FC = () => (
  <div className={styles.cardHeader}>
    <span className={styles.titleLine} />
    <span className={styles.badgeSquare} />
  </div>
);

export const DashboardBoard: React.FC<DashboardBoardProps> = ({
  brand,
  frame,
  getCardLift,
}) => {
  const boardRef = useCssVariables<HTMLDivElement>({
    "--primary-color": brand.primaryColor,
    "--accent-color": brand.accentColor,
    "--ring-angle": `${frame * 1.1}deg`,
  });

  return (
    <div ref={boardRef} className={styles.board}>
      <FloatingCard lift={getCardLift(0)}>
        <CardHeader />
        <div className={styles.textLines}>
          <span className={styles.lineFull} />
          <span className={styles.lineWide} />
        </div>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} />
        </div>
      </FloatingCard>

      <FloatingCard lift={getCardLift(1)} depth={90}>
        <CardHeader />
        <div className={styles.barRow}>
          {BAR_HEIGHTS.map((height, index) => (
            <BarItem key={index} percent={height} active={index === 3} />
          ))}
        </div>
      </FloatingCard>

      <FloatingCard lift={getCardLift(2)}>
        <CardHeader />
        <div className={styles.ringWrap}>
          <div className={styles.ring} />
        </div>
      </FloatingCard>

      <FloatingCard lift={getCardLift(3)}>
        <CardHeader />
        <div className={styles.listRows}>
          {[0, 1, 2].map((row) => (
            <div key={row} className={styles.listItem}>
              <div className={styles.listLeft}>
                <span className={styles.avatarDot} />
                <span className={styles.lineWide} />
              </div>
              <span className={styles.pill} />
            </div>
          ))}
        </div>
      </FloatingCard>

      <FloatingCard lift={getCardLift(4)} depth={98}>
        <CardHeader />
        <svg viewBox="0 0 320 120" fill="none" className={styles.lineChart}>
          <path
            d="M12 96 L62 72 L112 82 L162 46 L212 58 L262 28 L308 42"
            stroke={brand.primaryColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 106 L62 94 L112 98 L162 74 L212 82 L262 62 L308 70"
            stroke="rgba(15, 23, 42, 0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </FloatingCard>

      <FloatingCard lift={getCardLift(5)}>
        <CardHeader />
        <div className={styles.miniGrid}>
          {[0, 1, 2, 3].map((tile) => (
            <div key={tile} className={styles.miniTile}>
              <span className={styles.lineWide} />
              <span className={styles.lineFull} />
            </div>
          ))}
        </div>
      </FloatingCard>

      <FloatingCard lift={getCardLift(6)}>
        <CardHeader />
        <div className={styles.bulletRows}>
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className={styles.bulletItem}>
              <span className={styles.smallDot} />
              <span className={styles.lineFull} />
            </div>
          ))}
        </div>
      </FloatingCard>

      <FloatingCard lift={getCardLift(7)}>
        <CardHeader />
        <div className={styles.listRows}>
          {[0, 1, 2].map((item) => (
            <div key={item} className={styles.listLeft}>
              <span className={styles.avatarDot} />
              <span className={styles.lineFull} />
            </div>
          ))}
        </div>
      </FloatingCard>

      <FloatingCard lift={getCardLift(8)} depth={82}>
        <CardHeader />
        <div className={styles.inputBox} />
        <div className={styles.actionRow}>
          <div className={styles.actionButton} />
        </div>
      </FloatingCard>
    </div>
  );
};
