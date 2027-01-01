import Link from "next/link";
import React from "react";
import type {
  UseCaseGridProps,
  UseCaseTone,
  UseCaseVisual,
} from "./UseCaseGrid.interface";
import styles from "./UseCaseGrid.module.css";

const TONE_CLASS: Record<UseCaseTone, string> = {
  green: styles.green,
  blue: styles.blue,
  red: styles.red,
  purple: styles.purple,
  teal: styles.teal,
  amber: styles.amber,
};

const RoleIllustration: React.FC<{ visual: UseCaseVisual }> = ({ visual }) => {
  if (visual === "opener") {
    return (
      <svg viewBox="0 0 280 112" fill="none" className={styles.illustration}>
        <rect width="280" height="112" rx="8" fill="#161616" stroke="#2c2c2c" />
        <path
          d="M140 16L143 24L151 27L143 30L140 38L137 30L129 27L137 24L140 16Z"
          fill="#9dcd8f"
          className={styles.animSparkle}
        />
        <g className={styles.animFloat}>
          <rect
            x="66"
            y="48"
            width="148"
            height="48"
            rx="8"
            fill="#20221f"
            stroke="#56a065"
          />
          <rect
            x="84"
            y="62"
            width="64"
            height="7"
            rx="3.5"
            fill="#f5f5f5"
            opacity="0.85"
          />
          <rect x="84" y="75" width="106" height="5" rx="2.5" fill="#52525b" />
          <circle cx="192" cy="65" r="5" fill="#9dcd8f" className={styles.animPulse} />
        </g>
      </svg>
    );
  }

  if (visual === "feature") {
    return (
      <svg viewBox="0 0 280 112" fill="none" className={styles.illustration}>
        <rect width="280" height="112" rx="8" fill="#161616" stroke="#2c2c2c" />
        <circle cx="140" cy="56" r="24" stroke="#2c2c2c" />
        <circle cx="140" cy="56" r="42" stroke="#2c2c2c" />
        <rect
          x="124"
          y="40"
          width="32"
          height="32"
          rx="8"
          fill="#20221f"
          stroke="#60a5fa"
        />
        <circle cx="140" cy="56" r="5" fill="#93c5fd" className={styles.animPulse} />
        <g className={styles.animOrbit}>
          <circle cx="140" cy="14" r="6" fill="#20221f" stroke="#93c5fd" />
          <circle cx="182" cy="56" r="6" fill="#20221f" stroke="#60a5fa" />
          <circle cx="98" cy="70" r="6" fill="#20221f" stroke="#60a5fa" />
          <circle cx="168" cy="86" r="5" fill="#20221f" stroke="#3a3a3a" />
        </g>
      </svg>
    );
  }

  if (visual === "problem") {
    return (
      <svg viewBox="0 0 280 112" fill="none" className={styles.illustration}>
        <rect width="280" height="112" rx="8" fill="#161616" stroke="#2c2c2c" />
        <rect
          x="64"
          y="34"
          width="132"
          height="58"
          rx="7"
          transform="rotate(-7 130 63)"
          fill="#1b1b1b"
          stroke="#3a3a3a"
        />
        <g className={styles.animFloat}>
          <rect
            x="78"
            y="26"
            width="132"
            height="58"
            rx="7"
            transform="rotate(3 144 55)"
            fill="#20221f"
            stroke="#f87171"
            strokeOpacity="0.7"
          />
          <rect x="96" y="42" width="54" height="6" rx="3" fill="#fca5a5" />
          <rect x="96" y="54" width="84" height="5" rx="2.5" fill="#52525b" />
          <rect x="96" y="65" width="44" height="5" rx="2.5" fill="#3a3a3a" />
        </g>
      </svg>
    );
  }

  if (visual === "transition") {
    return (
      <svg viewBox="0 0 280 112" fill="none" className={styles.illustration}>
        <rect width="280" height="112" rx="8" fill="#161616" stroke="#2c2c2c" />
        <path d="M56 76 A84 84 0 0 1 224 76" stroke="#3a3a3a" strokeWidth="1.2" />
        <line
          x1="140"
          y1="22"
          x2="140"
          y2="42"
          stroke="#c4b5fd"
          strokeWidth="2"
          strokeLinecap="round"
          className={styles.animNeedle}
        />
        <text x="92" y="68" fill="#52525b" fontFamily="monospace" fontSize="14">
          8x
        </text>
        <text
          x="140"
          y="64"
          textAnchor="middle"
          fill="#c4b5fd"
          fontFamily="monospace"
          fontSize="22"
        >
          10x
        </text>
        <text x="180" y="68" fill="#52525b" fontFamily="monospace" fontSize="14">
          12x
        </text>
        <rect
          x="98"
          y="80"
          width="84"
          height="4"
          rx="2"
          fill="#a78bfa"
          fillOpacity="0.45"
        />
      </svg>
    );
  }

  if (visual === "chat") {
    return (
      <svg viewBox="0 0 280 112" fill="none" className={styles.illustration}>
        <rect width="280" height="112" rx="8" fill="#161616" stroke="#2c2c2c" />
        <rect
          x="116"
          y="20"
          width="118"
          height="24"
          rx="12"
          fill="#20221f"
          stroke="#3a3a3a"
        />
        <rect
          x="132"
          y="29"
          width="76"
          height="5"
          rx="2.5"
          fill="#9ca3af"
          opacity="0.6"
        />
        <rect
          x="46"
          y="54"
          width="24"
          height="24"
          rx="6"
          fill="#20221f"
          stroke="#2dd4bf"
        />
        <rect
          x="80"
          y="56"
          width="116"
          height="6"
          rx="3"
          fill="#5eead4"
          opacity="0.8"
        />
        <rect x="80" y="68" width="84" height="5" rx="2.5" fill="#52525b" />
        <rect x="80" y="80" width="44" height="5" rx="2.5" fill="#3a3a3a" />
        <rect x="130" y="78" width="5" height="9" fill="#5eead4" className={styles.animBlink} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 112" fill="none" className={styles.illustration}>
      <rect width="280" height="112" rx="8" fill="#161616" stroke="#2c2c2c" />
      <rect
        x="78"
        y="38"
        width="124"
        height="36"
        rx="18"
        fill="#20221f"
        stroke="#fbbf24"
        strokeOpacity="0.7"
      />
      <rect
        x="106"
        y="53"
        width="68"
        height="6"
        rx="3"
        fill="#f5f5f5"
        opacity="0.85"
      />
      <circle
        cx="176"
        cy="64"
        r="10"
        stroke="#fcd34d"
        strokeWidth="1.2"
        className={styles.animRipple}
      />
      <path
        d="M174 60L192 71L183 73.5L179.5 83L174 60Z"
        fill="#f5f5f5"
        stroke="#181818"
        strokeWidth="1.2"
        className={styles.animCursor}
      />
    </svg>
  );
};

export const UseCaseGrid: React.FC<UseCaseGridProps> = ({
  heading,
  subtitle,
  items,
}) => {
  return (
    <section id="templates" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className={`${styles.card} ${TONE_CLASS[item.tone]}`}
          >
            <RoleIllustration visual={item.visual} />
            <div className={styles.meta}>
              <div>
                <div className={styles.rowTitle}>{item.title}</div>
                <p className={styles.rowText}>{item.description}</p>
              </div>
              <span className={styles.arrow}>&rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
