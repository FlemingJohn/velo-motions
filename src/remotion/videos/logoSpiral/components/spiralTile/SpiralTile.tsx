import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SpiralIconKey } from "../../LogoSpiral.interface";
import type { SpiralTileProps } from "./SpiralTile.interface";
import styles from "./SpiralTile.module.css";

function renderIcon(iconKey: SpiralIconKey, className: string) {
  switch (iconKey) {
    case "spark":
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
          <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" />
        </svg>
      );
    case "command":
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
          <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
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
    case "globe":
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
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17" />
          <path d="M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5z" />
        </svg>
      );
    case "compass":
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
          <circle cx="12" cy="12" r="8.5" />
          <polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" />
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
          <path d="M13.2 2.8L4.8 13.4h6.4l-1 7.8 9-10.6h-6.6l0.6-7.8z" />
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
          <path d="M12 3.2l7 2.8v5.8c0 4.4-2.9 7.8-7 9.1-4.1-1.3-7-4.7-7-9.1V6l7-2.8z" />
          <path d="M9.2 12.2l1.9 1.9 3.8-3.8" />
        </svg>
      );
    case "grid":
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
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" />
        </svg>
      );
    case "wave":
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
          <path d="M3.5 12h2.8l2.2-5.5 3.4 11 3.1-8.5 2 3h3.5" />
        </svg>
      );
    case "cube":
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
          <path d="M12 3.2l7.5 4.2v9.2L12 20.8l-7.5-4.2V7.4L12 3.2z" />
          <path d="M4.5 7.4L12 11.6l7.5-4.2" />
          <path d="M12 11.6v9.2" />
        </svg>
      );
  }
}

export const SpiralTile: React.FC<SpiralTileProps> = ({ tile, iconColor }) => {
  const tileRef = useCssVariables<HTMLDivElement>({
    "--tile-size": `${tile.sizePx.toFixed(2)}px`,
    "--tile-radius": `${tile.radiusPx.toFixed(2)}px`,
    "--tile-bg-top": tile.surfaceTop,
    "--tile-bg-bottom": tile.surfaceBottom,
    "--tile-border": tile.borderColor,
    "--tile-highlight": `rgba(255, 255, 255, ${tile.highlightAlpha.toFixed(3)})`,
    "--tile-shadow-y": `${tile.shadowY.toFixed(2)}px`,
    "--tile-shadow-blur": `${tile.shadowBlur.toFixed(2)}px`,
    "--tile-shadow-color": `rgba(15, 23, 42, ${tile.shadowAlpha.toFixed(3)})`,
    "--tile-opacity": tile.opacity.toFixed(3),
    "--tile-z": String(tile.zIndex),
    "--tile-blur": `${tile.blurPx.toFixed(2)}px`,
    "--tile-x": `${tile.offsetX.toFixed(2)}px`,
    "--tile-y": `${tile.offsetY.toFixed(2)}px`,
    "--tile-tilt": `${tile.tiltDeg.toFixed(2)}deg`,
    "--tile-icon-color": iconColor,
    "--tile-icon-opacity": tile.iconOpacity.toFixed(3),
    "--tile-icon-scale": tile.iconScale.toFixed(3),
  });

  return (
    <div ref={tileRef} className={styles.tile} aria-label={tile.label}>
      {renderIcon(tile.iconKey, styles.icon)}
    </div>
  );
};
