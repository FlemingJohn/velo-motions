import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DockIconKind, DockTileProps } from "./DockTile.interface";
import styles from "./DockTile.module.css";

const renderGlyph = (kind: DockIconKind) => {
  if (kind === "folder") {
    return (
      <svg
        className={styles.glyph}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h4l2 2.5h7A2.5 2.5 0 0 1 21 10v6.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5Z" />
      </svg>
    );
  }

  if (kind === "mail") {
    return (
      <svg
        className={styles.glyph}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="m4.5 7 7.5 6 7.5-6" />
      </svg>
    );
  }

  if (kind === "calendar") {
    return (
      <svg
        className={styles.glyph}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" />
        <path d="M8 3.5v4M16 3.5v4M3.5 10.5h17" />
      </svg>
    );
  }

  return (
    <svg
      className={styles.glyph}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="17" r="2" />
    </svg>
  );
};

export const DockTile: React.FC<DockTileProps> = ({
  brand,
  isHero = false,
  iconKind = "folder",
  offsetX = 0,
  offsetY = 0,
  scale = 1,
  glowOpacity = 0,
  shadowStrength = 0,
}) => {
  const tileRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--primary-color": brand.primaryColor,
    "--tile-x": `${offsetX}px`,
    "--tile-y": `${offsetY}px`,
    "--tile-scale": String(scale),
    "--tile-z": isHero ? "3" : "2",
    "--glow-opacity": String(glowOpacity),
    "--shadow-boost": String(shadowStrength),
  });

  return (
    <div ref={tileRef} className={styles.anchor}>
      {isHero ? <div className={styles.glow} /> : null}
      <div className={styles.tile}>
        {isHero ? (
          <div className={styles.heroLogo}>
            <BrandLogo brand={brand} size="large" />
          </div>
        ) : (
          renderGlyph(iconKind)
        )}
      </div>
    </div>
  );
};
