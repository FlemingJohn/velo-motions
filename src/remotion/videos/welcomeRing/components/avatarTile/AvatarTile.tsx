import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type {
  AvatarTileTone,
  AvatarTileVariant,
} from "../../WelcomeRing.interface";
import type { AvatarTileProps } from "./AvatarTile.interface";
import styles from "./AvatarTile.module.css";

const TONE_CLASS_MAP: Record<AvatarTileTone, string> = {
  charcoal: styles.toneCharcoal,
  slate: styles.toneSlate,
  deep: styles.toneDeep,
  emerald: styles.toneEmerald,
};

function renderSilhouette(variant: AvatarTileVariant, className: string) {
  switch (variant) {
    case 0:
      return (
        <svg viewBox="0 0 124 124" className={className} aria-hidden="true">
          <circle cx="62" cy="43" r="22.5" fill="currentColor" />
          <path
            d="M8 124c0-29.5 22.5-50 54-50s54 20.5 54 50z"
            fill="currentColor"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 124 124" className={className} aria-hidden="true">
          <circle cx="62" cy="44" r="21" fill="currentColor" />
          <path
            d="M12 124c0.8-28 21.5-48 50-48s49.2 20 50 48z"
            fill="currentColor"
          />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 124 124" className={className} aria-hidden="true">
          <circle cx="62" cy="42" r="23" fill="currentColor" />
          <path
            d="M6 124c0-30.5 23.5-51 56-51s56 20.5 56 51z"
            fill="currentColor"
          />
        </svg>
      );
  }
}

export const AvatarTile: React.FC<AvatarTileProps> = ({
  x,
  y,
  scale,
  opacity,
  blurValue,
  zIndex,
  tone,
  variant,
  cardColor,
  accentColor,
}) => {
  const tileRef = useCssVariables<HTMLDivElement>({
    "--tile-card": cardColor,
    "--tile-accent": accentColor,
    "--tile-x": `${x}px`,
    "--tile-y": `${y}px`,
    "--tile-scale": String(scale),
    "--tile-opacity": String(opacity),
    "--tile-blur": blurValue,
    "--tile-z-index": String(zIndex),
  });

  const toneClass = TONE_CLASS_MAP[tone];

  return (
    <div ref={tileRef} className={`${styles.tile} ${toneClass}`}>
      {renderSilhouette(variant, styles.silhouette)}
    </div>
  );
};
