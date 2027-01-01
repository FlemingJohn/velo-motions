import React from "react";
import type { FeatureCardsProps } from "./FeatureCards.interface";
import styles from "./FeatureCards.module.css";

const FeatureVisual: React.FC<{ kind: "bars" | "dots" | "globe" }> = ({
  kind,
}) => {
  if (kind === "bars") {
    return (
      <svg viewBox="0 0 360 176" fill="none" className={styles.svg}>
        <rect
          x="1"
          y="1"
          width="358"
          height="174"
          rx="8"
          stroke="#2c2c2c"
          fill="#161616"
        />
        <rect
          x="22"
          y="26"
          width="96"
          height="74"
          rx="6"
          stroke="#56a065"
          fill="#20221f"
        />
        <rect x="34" y="42" width="52" height="5" rx="2.5" fill="#9dcd8f" />
        <rect x="34" y="54" width="38" height="4" rx="2" fill="#3a3a3a" />
        <rect x="34" y="66" width="66" height="4" rx="2" fill="#2c2c2c" />
        <rect
          x="132"
          y="26"
          width="96"
          height="74"
          rx="6"
          stroke="#3a3a3a"
          fill="#1b1b1b"
        />
        <rect x="144" y="42" width="58" height="5" rx="2.5" fill="#6b7280" />
        <rect x="144" y="54" width="42" height="4" rx="2" fill="#2c2c2c" />
        <rect x="144" y="66" width="70" height="4" rx="2" fill="#2c2c2c" />
        <rect
          x="242"
          y="26"
          width="96"
          height="74"
          rx="6"
          stroke="#3a3a3a"
          fill="#1b1b1b"
        />
        <rect x="254" y="42" width="54" height="5" rx="2.5" fill="#6b7280" />
        <rect x="254" y="54" width="36" height="4" rx="2" fill="#2c2c2c" />
        <rect x="254" y="66" width="62" height="4" rx="2" fill="#2c2c2c" />
        <line x1="22" y1="130" x2="338" y2="130" stroke="#2c2c2c" strokeWidth="2" />
        <rect
          x="22"
          y="123"
          width="102"
          height="14"
          rx="7"
          fill="#3e7e4a"
          stroke="#9dcd8f"
        />
        <rect x="136" y="123" width="84" height="14" rx="7" fill="#2c2c2c" />
        <rect
          x="232"
          y="123"
          width="106"
          height="14"
          rx="7"
          fill="#20221f"
          stroke="#3a3a3a"
        />
        <circle cx="114" cy="130" r="3" fill="#f5f5f5" className={styles.animPulse} />
      </svg>
    );
  }

  if (kind === "dots") {
    return (
      <svg viewBox="0 0 360 176" fill="none" className={styles.svg}>
        <rect
          x="1"
          y="1"
          width="358"
          height="174"
          rx="8"
          stroke="#2c2c2c"
          fill="#161616"
        />
        <rect
          x="24"
          y="28"
          width="126"
          height="120"
          rx="7"
          stroke="#3a3a3a"
          fill="#1b1b1b"
        />
        <circle cx="54" cy="60" r="11" fill="#3e7e4a" />
        <circle cx="87" cy="60" r="11" fill="#56a065" />
        <circle cx="120" cy="60" r="11" fill="#9dcd8f" />
        <rect x="42" y="92" width="90" height="7" rx="3.5" fill="#2c2c2c" />
        <rect x="42" y="110" width="66" height="7" rx="3.5" fill="#2c2c2c" />
        <rect x="42" y="126" width="76" height="5" rx="2.5" fill="#242424" />
        <path
          d="M150 60H210M150 88H210M150 116H210"
          stroke="#56a065"
          strokeWidth="1.2"
          className={styles.animDash}
        />
        <circle cx="180" cy="88" r="5" fill="#9dcd8f" className={styles.animPulse} />
        <rect
          x="210"
          y="28"
          width="126"
          height="120"
          rx="7"
          stroke="#56a065"
          fill="#20221f"
        />
        <rect x="230" y="48" width="28" height="28" rx="7" fill="#56a065" />
        <rect
          x="268"
          y="56"
          width="48"
          height="6"
          rx="3"
          fill="#f5f5f5"
          opacity="0.85"
        />
        <rect x="268" y="68" width="32" height="4" rx="2" fill="#9ca3af" opacity="0.5" />
        <rect
          x="230"
          y="96"
          width="86"
          height="32"
          rx="16"
          fill="#3e7e4a"
          stroke="#9dcd8f"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 176" fill="none" className={styles.svg}>
      <defs>
        <clipPath id="veloExportGlobeClip">
          <rect x="1" y="1" width="358" height="174" rx="8" />
        </clipPath>
        <radialGradient id="veloExportGlow" cx="50%" cy="100%" r="72%">
          <stop offset="0%" stopColor="#56a065" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#3e7e4a" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#161616" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g clipPath="url(#veloExportGlobeClip)">
        <rect x="0" y="0" width="360" height="176" fill="#161616" />
        <rect x="0" y="0" width="360" height="176" fill="url(#veloExportGlow)" />
        <circle cx="180" cy="186" r="122" stroke="#3f3f46" strokeWidth="1" />
        <ellipse cx="180" cy="186" rx="82" ry="122" stroke="#2c2c2c" strokeWidth="1" />
        <ellipse cx="180" cy="186" rx="40" ry="122" stroke="#2c2c2c" strokeWidth="1" />
        <line x1="180" y1="64" x2="180" y2="176" stroke="#2c2c2c" strokeWidth="1" />
        <path d="M74 134 Q180 104 286 134" stroke="#2c2c2c" strokeWidth="1" />
        <path d="M98 102 Q180 78 262 102" stroke="#3f3f46" strokeWidth="1" />
        <path
          d="M108 158 Q154 78 242 96"
          stroke="#3e7e4a"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <path
          d="M108 158 Q154 78 242 96"
          stroke="#9dcd8f"
          strokeWidth="1.6"
          strokeLinecap="round"
          className={styles.animArc}
        />
        <circle cx="242" cy="96" r="4" fill="#9dcd8f" className={styles.animPulse} />
        <circle
          cx="242"
          cy="96"
          r="10"
          stroke="#9dcd8f"
          strokeOpacity="0.35"
          strokeWidth="1"
          className={styles.animPulse}
        />
        <g transform="translate(18, 16)">
          <rect width="98" height="24" rx="12" fill="#1b1b1b" stroke="#3a3a3a" />
          <circle cx="13" cy="12" r="3" fill="#9dcd8f" className={styles.animPulse} />
          <text
            x="23"
            y="16"
            fill="#d4d4d8"
            fontFamily="monospace"
            fontSize="11"
          >
            1080p MP4
          </text>
        </g>
        <g transform="translate(262, 16)">
          <rect width="80" height="24" rx="12" fill="#1b1b1b" stroke="#2c2c2c" />
          <text
            x="40"
            y="16"
            textAnchor="middle"
            fill="#9ca3af"
            fontFamily="monospace"
            fontSize="11"
          >
            30 FPS
          </text>
        </g>
      </g>
      <rect x="0.5" y="0.5" width="359" height="175" rx="8" stroke="#2c2c2c" />
    </svg>
  );
};

export const FeatureCards: React.FC<FeatureCardsProps> = ({
  heading,
  items,
}) => {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.headingRow}>
        <h2 className={styles.heading}>{heading}</h2>
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <article key={item.id} className={styles.card}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardText}>{item.description}</p>
            <div className={styles.visualBox}>
              <FeatureVisual kind={item.visual} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
