import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { PlatformPillProps } from "./PlatformPill.interface";
import styles from "./PlatformPill.module.css";

const PlatformGlyph: React.FC<{
  icon?: string;
  name: string;
  color: string;
}> = ({ icon, name, color }) => {
  const key = icon ?? name.toLowerCase();

  if (key.includes("globe") || key.includes("web") || key.includes("browser")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
        <ellipse cx="12" cy="12" rx="4.2" ry="9" stroke={color} strokeWidth="1.8" />
        <path d="M3.5 12H20.5" stroke={color} strokeWidth="1.8" />
      </svg>
    );
  }

  if (key.includes("laptop") || key.includes("mac") || key.includes("desktop")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <rect x="4" y="5" width="16" height="11" rx="2" stroke={color} strokeWidth="2" />
        <path d="M2 19H22" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("git") || key.includes("code") || key.includes("github")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <path
          d="M9 7L4 12L9 17M15 7L20 12L15 17"
          stroke={color}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("chat") || key.includes("slack") || key.includes("discord")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <path
          d="M5 6.5C5 5.67 5.67 5 6.5 5H17.5C18.33 5 19 5.67 19 6.5V14.5C19 15.33 18.33 16 17.5 16H10L5.5 19.5V16H6.5C5.67 16 5 15.33 5 14.5V6.5Z"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("layer") || key.includes("linear") || key.includes("figma")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 4L20 8.5L12 13L4 8.5L12 4Z"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M4 13.5L12 18L20 13.5"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("phone") || key.includes("ios") || key.includes("android")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <rect x="7" y="3" width="10" height="18" rx="2.5" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="17.5" r="1" fill={color} />
      </svg>
    );
  }

  if (key.includes("cloud") || key.includes("api")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <path
          d="M7 18H17.5C19.4 18 21 16.4 21 14.5C21 12.7 19.6 11.2 17.9 11C17.3 7.8 14.6 5.5 11.3 5.5C7.8 5.5 5 8.1 4.6 11.5C3.1 12 2 13.4 2 15C2 16.7 3.3 18 5 18H7Z"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("bolt") || key.includes("fast")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <path
          d="M13 3L5 14H11.5L10.5 21L19 10H12.5L13 3Z"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key.includes("terminal") || key.includes("cli")) {
    return (
      <svg className={styles.glyphSvg} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2.5" stroke={color} strokeWidth="2" />
        <path
          d="M7.5 10L10.5 12L7.5 14M12.5 14H16.5"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return <span className={styles.monogram}>{name.slice(0, 1).toUpperCase()}</span>;
};

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((char) => char + char)
          .join("")
      : clean;
  if (full.length !== 6) {
    return `rgba(15, 23, 42, ${alpha.toFixed(3)})`;
  }
  const value = Number.parseInt(full, 16);
  if (Number.isNaN(value)) {
    return `rgba(15, 23, 42, ${alpha.toFixed(3)})`;
  }
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

export const PlatformPill: React.FC<PlatformPillProps> = ({
  pill,
  textColor,
  primaryColor,
}) => {
  const expandProgress = Math.max(0, Math.min(1, (pill.widthPx - 122) / 118));
  const centeredLeft = Math.max(0, (pill.widthPx - 4 - pill.iconSizePx) / 2);
  const iconLeft = centeredLeft * (1 - expandProgress) + 24 * expandProgress;
  const showLabel = pill.labelOpacity > 0.02 && pill.widthPx > 170;
  const glyphColor =
    pill.accentStrength > 0.05
      ? hexToRgba(primaryColor, 0.55 + 0.45 * pill.accentStrength)
      : "#64748b";
  const borderColor =
    pill.accentStrength > 0.02
      ? hexToRgba(primaryColor, pill.accentStrength * 0.85)
      : "rgba(15, 23, 42, 0.04)";
  const shadow =
    pill.isPrimaryFocus
      ? "0 18px 36px -22px rgba(15, 23, 42, 0.24)"
      : "0 8px 20px -16px rgba(15, 23, 42, 0.14)";

  const pillRef = useCssVariables<HTMLDivElement>({
    "--pill-width": `${pill.widthPx}px`,
    "--pill-height": `${pill.heightPx}px`,
    "--pill-radius": `${pill.radiusPx}px`,
    "--pill-y": `${pill.offsetY}px`,
    "--pill-opacity": String(pill.opacity),
    "--pill-pad": "0px",
    "--pill-border": borderColor,
    "--pill-shadow": shadow,
    "--icon-size": `${pill.iconSizePx}px`,
    "--icon-center-shift": `${iconLeft}px`,
    "--glyph-color": glyphColor,
    "--label-color": textColor,
    "--label-weight": pill.isPrimaryFocus ? "500" : "400",
    "--label-opacity": String(pill.labelOpacity),
  });

  return (
    <div ref={pillRef} className={styles.pill}>
      <div className={styles.iconTile}>
        <PlatformGlyph icon={pill.icon} name={pill.name} color={glyphColor} />
      </div>
      {showLabel ? <span className={styles.label}>{pill.name}</span> : null}
    </div>
  );
};
