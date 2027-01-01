import Link from "next/link";
import React from "react";
import type { SpeedSectionProps } from "./SpeedSection.interface";
import styles from "./SpeedSection.module.css";

export const SpeedSection: React.FC<SpeedSectionProps> = ({
  heading,
  description,
  buttonLabel,
  buttonHref,
  statValue,
  statLabel,
  points,
}) => {
  return (
    <section id="speed" className={styles.section}>
      <div className={styles.topRow}>
        <div>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.description}>{description}</p>
          <Link href={buttonHref} className={styles.button}>
            {buttonLabel}
          </Link>
        </div>

        <div className={styles.statBox}>
          <div className={styles.statValue}>{statValue}</div>
          <div className={styles.statLabel}>{statLabel}</div>
        </div>
      </div>

      <svg viewBox="0 0 860 220" className={styles.chart} fill="none">
        <defs>
          <linearGradient id="veloSpeedArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9dcd8f" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9dcd8f" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="#2c2c2c" strokeWidth="1">
          <line x1="60" y1="30" x2="820" y2="30" strokeDasharray="3 4" />
          <line x1="60" y1="72" x2="820" y2="72" strokeDasharray="3 4" />
          <line x1="60" y1="114" x2="820" y2="114" strokeDasharray="3 4" />
          <line x1="60" y1="156" x2="820" y2="156" strokeDasharray="3 4" />
          <line x1="60" y1="184" x2="820" y2="184" stroke="#3a3a3a" />
          <line x1="250" y1="30" x2="250" y2="184" opacity="0.5" />
          <line x1="440" y1="30" x2="440" y2="184" opacity="0.5" />
          <line x1="630" y1="30" x2="630" y2="184" opacity="0.5" />
        </g>

        <g fill="#6b7280" fontFamily="monospace" fontSize="11">
          <text x="16" y="34">
            100%
          </text>
          <text x="22" y="76">
            75%
          </text>
          <text x="22" y="118">
            50%
          </text>
          <text x="22" y="160">
            25%
          </text>
          <text x="60" y="204">
            Pick scene
          </text>
          <text x="232" y="204">
            Swap props
          </text>
          <text x="418" y="204">
            Preview GIF
          </text>
          <text x="602" y="204">
            Export MP4
          </text>
          <text x="772" y="204">
            Shipped
          </text>
        </g>

        <path
          d="M60 184 C150 96, 200 58, 250 52 C350 40, 410 38, 440 36 C560 30, 620 29, 820 28 L820 184 Z"
          fill="url(#veloSpeedArea)"
        />
        <path
          d="M60 184 C150 96, 200 58, 250 52 C350 40, 410 38, 440 36 C560 30, 620 29, 820 28"
          stroke="#9dcd8f"
          strokeWidth="2.2"
        />
        <path
          d="M60 184 C190 166, 290 148, 440 128 C580 110, 700 98, 820 90"
          stroke="#52525b"
          strokeWidth="1.6"
          className={styles.animDash}
        />

        <circle
          cx="250"
          cy="52"
          r="4.5"
          fill="#181818"
          stroke="#9dcd8f"
          strokeWidth="2"
        />
        <circle
          cx="440"
          cy="36"
          r="4.5"
          fill="#181818"
          stroke="#9dcd8f"
          strokeWidth="2"
        />
        <circle cx="630" cy="30" r="4.5" fill="#9dcd8f" className={styles.animPulse} />
        <circle
          cx="630"
          cy="30"
          r="10"
          stroke="#9dcd8f"
          strokeOpacity="0.35"
          className={styles.animPulse}
        />

        <rect
          x="652"
          y="14"
          width="152"
          height="22"
          rx="11"
          fill="#181818"
          stroke="#56a065"
        />
        <text
          x="728"
          y="29"
          textAnchor="middle"
          fill="#9dcd8f"
          fontFamily="monospace"
          fontSize="10"
        >
          VELO · ~2 MIN
        </text>

        <rect
          x="652"
          y="102"
          width="152"
          height="22"
          rx="11"
          fill="#181818"
          stroke="#3a3a3a"
        />
        <text
          x="728"
          y="117"
          textAnchor="middle"
          fill="#9ca3af"
          fontFamily="monospace"
          fontSize="10"
        >
          MANUAL · ~2 HRS
        </text>
      </svg>

      <div className={styles.pointGrid}>
        {points.map((point) => (
          <div key={point.title}>
            <div className={styles.pointTitle}>{point.title}</div>
            <p className={styles.pointDetail}>{point.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
