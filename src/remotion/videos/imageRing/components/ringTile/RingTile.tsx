import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { RingTileIcon } from "../../ImageRing.interface";
import type { RingTileProps } from "./RingTile.interface";
import styles from "./RingTile.module.css";

function renderIcon(icon: RingTileIcon, className: string) {
  switch (icon) {
    case "code":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M8.5 7.5L4 12L8.5 16.5" />
          <path d="M15.5 7.5L20 12L15.5 16.5" />
          <path d="M13.5 5.5L10.5 18.5" />
        </svg>
      );
    case "bolt":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M13 2.5L4.5 13.5h6.5L10 21.5l9.5-11h-6.5z" />
        </svg>
      );
    case "layers":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M12 3.5L3.5 8l8.5 4.5L20.5 8 12 3.5z" />
          <path d="M3.5 12.2L12 16.7l8.5-4.5" />
          <path d="M3.5 16.4L12 20.9l8.5-4.5" />
        </svg>
      );
    case "cloud":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 17 8.5a4 4 0 0 1 .5 10.5z" />
        </svg>
      );
    case "chart":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M5 18.5V12" />
          <path d="M12 18.5V6" />
          <path d="M19 18.5V9.5" />
        </svg>
      );
    case "git":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <circle cx="6.5" cy="6" r="2.2" />
          <circle cx="17.5" cy="7.5" r="2.2" />
          <circle cx="6.5" cy="18" r="2.2" />
          <path d="M6.5 8.2v7.6" />
          <path d="M17.5 9.7v1.8a4.5 4.5 0 0 1-4.5 4.5H8.7" />
        </svg>
      );
    case "chat":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M20.5 14a2 2 0 0 1-2 2H8l-4.5 4V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "db":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
        </svg>
      );
    case "mail":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      );
    case "shield":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M12 3.2l7 2.8v5.5c0 4.6-2.9 8.1-7 9.5-4.1-1.4-7-4.9-7-9.5V6l7-2.8z" />
          <path d="M9.2 12.2l2 2 3.8-4.2" />
        </svg>
      );
  }
}

export const RingTile: React.FC<RingTileProps> = ({
  icon,
  x,
  y,
  z,
  scale,
  opacity,
  iconOpacity,
  zIndex,
  shadowAlpha,
  cardColor,
  textColor,
}) => {
  const tileRef = useCssVariables<HTMLDivElement>({
    "--tile-bg": cardColor,
    "--tile-color": textColor,
    "--tile-x": `${x}px`,
    "--tile-y": `${y}px`,
    "--tile-z": `${z}px`,
    "--tile-scale": String(scale),
    "--tile-opacity": String(opacity),
    "--tile-icon-opacity": String(iconOpacity),
    "--tile-z-index": String(zIndex),
    "--tile-shadow-alpha": String(shadowAlpha),
  });

  return (
    <div ref={tileRef} className={styles.tile} aria-label={icon}>
      {renderIcon(icon, styles.icon)}
    </div>
  );
};
