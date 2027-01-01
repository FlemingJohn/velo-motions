import Link from "next/link";
import React from "react";
import type { SplitShowcaseProps } from "./SplitShowcase.interface";
import styles from "./SplitShowcase.module.css";

const TimelineIllustration: React.FC = () => (
  <svg viewBox="0 0 460 270" fill="none" className={styles.svg}>
    <rect
      x="6"
      y="6"
      width="448"
      height="258"
      rx="12"
      fill="#151515"
      fillOpacity="0.96"
      stroke="#3a3a3a"
    />
    <rect x="6" y="6" width="448" height="36" rx="12" fill="#1b1b1b" />
    <rect x="6" y="28" width="448" height="14" fill="#1b1b1b" />
    <line x1="6" y1="42" x2="454" y2="42" stroke="#2c2c2c" />
    <circle cx="24" cy="24" r="4" fill="#3f3f46" />
    <circle cx="38" cy="24" r="4" fill="#3f3f46" />
    <circle cx="52" cy="24" r="4" fill="#3f3f46" />
    <text x="74" y="28" fill="#9ca3af" fontFamily="monospace" fontSize="11">
      scene-architecture.tsx
    </text>
    <rect
      x="366"
      y="15"
      width="72"
      height="18"
      rx="9"
      fill="#20221f"
      stroke="#56a065"
    />
    <text
      x="402"
      y="27"
      textAnchor="middle"
      fill="#9dcd8f"
      fontFamily="monospace"
      fontSize="10"
    >
      34 SCENES
    </text>

    <rect
      x="24"
      y="60"
      width="94"
      height="72"
      rx="8"
      fill="#1d201d"
      stroke="#56a065"
    />
    <rect x="36" y="74" width="22" height="22" rx="5" fill="#3e7e4a" />
    <rect x="36" y="106" width="54" height="5" rx="2.5" fill="#9dcd8f" />
    <rect x="36" y="116" width="38" height="4" rx="2" fill="#52525b" />

    <path
      d="M122 96H134"
      stroke="#9dcd8f"
      strokeWidth="1.3"
      className={styles.animDash}
    />

    <rect
      x="136"
      y="60"
      width="94"
      height="72"
      rx="8"
      fill="#1b1b1b"
      stroke="#3a3a3a"
    />
    <path
      d="M150 112L174 82L198 100L216 74"
      stroke="#f87171"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="216" cy="74" r="3" fill="#f87171" className={styles.animPulse} />
    <rect x="150" y="118" width="44" height="4" rx="2" fill="#52525b" />

    <path
      d="M234 96H246"
      stroke="#9dcd8f"
      strokeWidth="1.3"
      className={styles.animDash}
    />

    <rect
      x="248"
      y="60"
      width="94"
      height="72"
      rx="8"
      fill="#1b1b1b"
      stroke="#3a3a3a"
    />
    <rect
      x="262"
      y="74"
      width="66"
      height="12"
      rx="6"
      fill="#20221f"
      stroke="#60a5fa"
      strokeOpacity="0.7"
    />
    <rect
      x="262"
      y="94"
      width="48"
      height="5"
      rx="2.5"
      fill="#9ca3af"
      opacity="0.6"
    />
    <rect x="262" y="105" width="58" height="5" rx="2.5" fill="#52525b" />
    <rect x="262" y="116" width="34" height="5" rx="2.5" fill="#3a3a3a" />

    <path
      d="M346 96H358"
      stroke="#9dcd8f"
      strokeWidth="1.3"
      className={styles.animDash}
    />

    <rect
      x="360"
      y="60"
      width="76"
      height="72"
      rx="8"
      fill="#1d201d"
      stroke="#fbbf24"
      strokeOpacity="0.6"
    />
    <rect
      x="372"
      y="88"
      width="52"
      height="18"
      rx="9"
      fill="#3e7e4a"
      stroke="#9dcd8f"
    />
    <circle cx="412" cy="100" r="2.5" fill="#f5f5f5" className={styles.animPulse} />

    <line x1="24" y1="156" x2="436" y2="156" stroke="#2c2c2c" />
    <text x="24" y="176" fill="#6b7280" fontFamily="monospace" fontSize="10">
      0f
    </text>
    <text x="122" y="176" fill="#6b7280" fontFamily="monospace" fontSize="10">
      45f
    </text>
    <text x="224" y="176" fill="#6b7280" fontFamily="monospace" fontSize="10">
      90f
    </text>
    <text x="326" y="176" fill="#6b7280" fontFamily="monospace" fontSize="10">
      135f
    </text>
    <text x="412" y="176" fill="#6b7280" fontFamily="monospace" fontSize="10">
      180f
    </text>

    <rect
      x="24"
      y="186"
      width="112"
      height="16"
      rx="4"
      fill="#3e7e4a"
      fillOpacity="0.7"
      stroke="#56a065"
    />
    <rect
      x="142"
      y="186"
      width="136"
      height="16"
      rx="4"
      fill="#20221f"
      stroke="#60a5fa"
      strokeOpacity="0.6"
    />
    <rect
      x="284"
      y="186"
      width="152"
      height="16"
      rx="4"
      fill="#20221f"
      stroke="#a78bfa"
      strokeOpacity="0.5"
    />

    <path
      d="M24 236C110 236 140 212 220 218C300 224 340 206 436 212"
      stroke="#9dcd8f"
      strokeWidth="1.4"
      fill="none"
    />
    <g className={styles.animPlayhead}>
      <line x1="210" y1="158" x2="210" y2="246" stroke="#9dcd8f" strokeWidth="1.2" />
      <polygon points="205,154 215,154 210,162" fill="#9dcd8f" />
      <circle cx="210" cy="217" r="3.5" fill="#9dcd8f" />
    </g>
  </svg>
);

const CodeIllustration: React.FC = () => (
  <svg viewBox="0 0 460 270" fill="none" className={styles.svg}>
    <rect
      x="6"
      y="6"
      width="448"
      height="258"
      rx="12"
      fill="#151515"
      fillOpacity="0.96"
      stroke="#3a3a3a"
    />
    <line x1="230" y1="6" x2="230" y2="264" stroke="#2c2c2c" />
    <text x="24" y="34" fill="#9dcd8f" fontFamily="monospace" fontSize="11">
      PROMPT_INPUT.TSX
    </text>
    <text x="24" y="66" fill="#6b7280" fontFamily="monospace" fontSize="11">
      &lt;PromptInput
    </text>
    <text x="34" y="88" fill="#d4d4d8" fontFamily="monospace" fontSize="11">
      brand=<tspan fill="#9dcd8f">{"{defaultBrand}"}</tspan>
    </text>
    <text x="34" y="110" fill="#d4d4d8" fontFamily="monospace" fontSize="11">
      prefix=<tspan fill="#fcd34d">&quot;Build a&quot;</tspan>
    </text>
    <text x="34" y="132" fill="#d4d4d8" fontFamily="monospace" fontSize="11">
      words=<tspan fill="#93c5fd">{'{["demo","reel"]}'}</tspan>
    </text>
    <text x="24" y="154" fill="#6b7280" fontFamily="monospace" fontSize="11">
      /&gt;
    </text>
    <rect x="44" y="144" width="6" height="12" fill="#9dcd8f" className={styles.animBlink} />

    <rect
      x="24"
      y="182"
      width="182"
      height="60"
      rx="8"
      fill="#1b1b1b"
      stroke="#2c2c2c"
    />
    <text x="36" y="204" fill="#9ca3af" fontFamily="monospace" fontSize="10">
      STATUS
    </text>
    <circle cx="42" cy="224" r="4" fill="#56a065" className={styles.animPulse} />
    <text x="54" y="228" fill="#f5f5f5" fontFamily="monospace" fontSize="11">
      0 comments · 0 inline
    </text>

    <text x="250" y="34" fill="#9ca3af" fontFamily="monospace" fontSize="11">
      OUTPUT · 1920x1080
    </text>
    <rect
      x="250"
      y="54"
      width="184"
      height="106"
      rx="8"
      fill="#20221f"
      stroke="#56a065"
    />
    <g className={styles.animFloat}>
      <rect
        x="272"
        y="92"
        width="140"
        height="30"
        rx="15"
        fill="#181818"
        stroke="#9dcd8f"
        strokeWidth="1.2"
      />
      <circle cx="290" cy="107" r="6" fill="#9dcd8f" className={styles.animPulse} />
      <rect
        x="304"
        y="104"
        width="66"
        height="6"
        rx="3"
        fill="#f5f5f5"
        opacity="0.8"
      />
      <circle cx="395" cy="107" r="7" fill="#3e7e4a" stroke="#9dcd8f" />
    </g>

    <rect
      x="250"
      y="182"
      width="184"
      height="60"
      rx="8"
      fill="#1b1b1b"
      stroke="#2c2c2c"
    />
    <text x="262" y="204" fill="#9dcd8f" fontFamily="monospace" fontSize="10">
      $ npm run render
    </text>
    <rect x="262" y="218" width="160" height="6" rx="3" fill="#2c2c2c" />
    <rect
      x="262"
      y="218"
      width="160"
      height="6"
      rx="3"
      fill="#56a065"
      className={styles.animProgress}
    />
  </svg>
);

export const SplitShowcase: React.FC<SplitShowcaseProps> = ({
  id,
  heading,
  description,
  buttonLabel,
  buttonHref,
  points,
  visualKind,
  flipped,
}) => {
  const sectionClass = flipped
    ? `${styles.section} ${styles.flipped}`
    : styles.section;

  return (
    <section id={id} className={sectionClass}>
      <div className={styles.textColumn}>
        <div>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.description}>{description}</p>
          <Link href={buttonHref} className={styles.button}>
            {buttonLabel}
          </Link>
        </div>

        <div className={styles.pointList}>
          {points.map((point) => (
            <div key={point.title} className={styles.point}>
              <div className={styles.pointTitle}>{point.title}</div>
              <p className={styles.pointDetail}>{point.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.visualColumn}>
        {visualKind === "timeline" ? (
          <TimelineIllustration />
        ) : (
          <CodeIllustration />
        )}
      </div>
    </section>
  );
};
