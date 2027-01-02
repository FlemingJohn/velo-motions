import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AppTileIcon, AppTileProps } from "./AppTile.interface";
import styles from "./AppTile.module.css";

function renderIcon(icon: AppTileIcon) {
  if (icon === "mail") {
    return (
      <svg
        className={styles.icon}
        viewBox="0 0 48 48"
        fill="none"
      >
        <rect
          x="6"
          y="10"
          width="36"
          height="28"
          rx="5"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <path
          d="M8.5 13.5L24 26L39.5 13.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "chat") {
    return (
      <svg
        className={styles.icon}
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          d="M11 10H37C39.7614 10 42 12.2386 42 15V29C42 31.7614 39.7614 34 37 34H22L13 40V34H11C8.23858 34 6 31.7614 6 29V15C6 12.2386 8.23858 10 11 10Z"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M15 19H33"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M15 26H27"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className={styles.icon}
      viewBox="0 0 48 48"
      fill="none"
    >
      <rect
        x="7"
        y="11"
        width="34"
        height="30"
        rx="5"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M7 20H41"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M16 7V14"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M32 7V14"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <rect x="14" y="26" width="5" height="5" rx="1.5" fill="currentColor" />
      <rect x="21.5" y="26" width="5" height="5" rx="1.5" fill="currentColor" />
      <rect x="29" y="26" width="5" height="5" rx="1.5" fill="currentColor" />
    </svg>
  );
}

export const AppTile: React.FC<AppTileProps> = ({
  icon,
  x,
  y,
  rotateDeg,
  scale,
  opacity,
  iconColor,
}) => {
  const tileRef = useCssVariables<HTMLDivElement>({
    "--tile-x": `${x.toFixed(2)}px`,
    "--tile-y": `${y.toFixed(2)}px`,
    "--tile-rotate": `${rotateDeg.toFixed(2)}deg`,
    "--tile-scale": scale.toFixed(4),
    "--tile-opacity": opacity.toFixed(4),
    "--tile-icon-color": iconColor,
  });

  return (
    <div ref={tileRef} className={styles.tile}>
      {renderIcon(icon)}
    </div>
  );
};
