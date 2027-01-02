import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AvatarTone } from "../../TeamWall.interface";
import type { MemberCardProps } from "./MemberCard.interface";
import styles from "./MemberCard.module.css";

function resolveTonePalette(
  tone: AvatarTone,
  primaryColor: string,
  accentColor: string,
  cardColor: string
) {
  if (tone === "primary") {
    return {
      fill: `radial-gradient(circle at 32% 28%, color-mix(in srgb, ${cardColor} 88%, ${primaryColor}), color-mix(in srgb, ${primaryColor} 18%, ${cardColor}))`,
      ring: `color-mix(in srgb, ${primaryColor} 32%, rgba(15, 23, 42, 0.14))`,
      ink: `color-mix(in srgb, ${primaryColor} 86%, #1e293b)`,
    };
  }
  if (tone === "accent") {
    return {
      fill: `radial-gradient(circle at 32% 28%, color-mix(in srgb, ${cardColor} 90%, ${accentColor}), color-mix(in srgb, ${accentColor} 28%, ${cardColor}))`,
      ring: `color-mix(in srgb, ${accentColor} 52%, rgba(15, 23, 42, 0.12))`,
      ink: `color-mix(in srgb, ${primaryColor} 68%, #334155)`,
    };
  }
  if (tone === "slate") {
    return {
      fill: `radial-gradient(circle at 32% 28%, #f8fafc, #dfe5ec)`,
      ring: "rgba(71, 85, 105, 0.22)",
      ink: "#334155",
    };
  }
  if (tone === "warm") {
    return {
      fill: `radial-gradient(circle at 32% 28%, #fcfaf7, #e8e2d9)`,
      ring: "rgba(100, 92, 82, 0.2)",
      ink: "#4a453f",
    };
  }
  return {
    fill: `radial-gradient(circle at 32% 28%, #ffffff, #ebeef2)`,
    ring: "rgba(15, 23, 42, 0.16)",
    ink: "#475569",
  };
}

export const MemberCard: React.FC<MemberCardProps> = ({ brand, state }) => {
  const palette = resolveTonePalette(
    state.tone,
    brand.primaryColor,
    brand.accentColor,
    brand.cardColor
  );

  const cardSurface = state.isHero
    ? `color-mix(in srgb, ${brand.cardColor} 96%, transparent)`
    : `color-mix(in srgb, ${brand.cardColor} 76%, transparent)`;

  const cardBorder = state.isHero
    ? `color-mix(in srgb, ${brand.primaryColor} 24%, rgba(15, 23, 42, 0.1))`
    : "rgba(15, 23, 42, 0.065)";

  const cardShadow = state.isHero
    ? "0 30px 66px -26px rgba(15, 23, 42, 0.22), 0 12px 26px -14px rgba(15, 23, 42, 0.1)"
    : "0 20px 44px -24px rgba(15, 23, 42, 0.15), 0 6px 16px -10px rgba(15, 23, 42, 0.07)";

  const avatarShadow = state.isHero
    ? "0 16px 32px -14px rgba(15, 23, 42, 0.24), 0 4px 10px -4px rgba(15, 23, 42, 0.08)"
    : "0 12px 24px -14px rgba(15, 23, 42, 0.18), 0 3px 8px -4px rgba(15, 23, 42, 0.06)";

  const cardRef = useCssVariables<HTMLDivElement>({
    "--card-x": `${state.x}px`,
    "--card-y": `${state.y}px`,
    "--card-scale": String(state.scale),
    "--card-opacity": String(state.opacity),
    "--card-blur": state.blurPx > 0.08 ? `blur(${state.blurPx}px)` : "none",
    "--card-z": String(state.zIndex),
    "--card-surface": cardSurface,
    "--card-border": cardBorder,
    "--card-shadow": cardShadow,
    "--avatar-fill": palette.fill,
    "--avatar-ring": palette.ring,
    "--avatar-ink": palette.ink,
    "--avatar-shadow": avatarShadow,
    "--name-color": state.isHero
      ? brand.textColor
      : `color-mix(in srgb, ${brand.textColor} 88%, ${brand.secondaryTextColor})`,
    "--role-color": brand.secondaryTextColor,
    "--contact-color": `color-mix(in srgb, ${brand.secondaryTextColor} 86%, transparent)`,
    "--handle-color": `color-mix(in srgb, ${brand.secondaryTextColor} 68%, transparent)`,
  });

  const cardClass = state.isHero
    ? `${styles.card} ${styles.hero}`
    : styles.card;

  return (
    <div ref={cardRef} className={cardClass}>
      <div className={styles.avatar} aria-hidden="true">
        <div className={styles.avatarInnerRing} />
        {state.avatarStyle === "monogram" ? (
          <span className={styles.monogram}>{state.initials}</span>
        ) : (
          <svg className={styles.silhouette} viewBox="0 0 118 118">
            <circle className={styles.silhouetteShape} cx="59" cy="44" r="19" />
            <path
              className={styles.silhouetteShape}
              d="M22 108 C25 81, 40 69, 59 69 C78 69, 93 81, 96 108 Z"
            />
          </svg>
        )}
      </div>
      <div className={styles.meta}>
        <span className={styles.name}>{state.name}</span>
        <span className={styles.role}>{state.role}</span>
        <div className={styles.contactGroup}>
          <span className={styles.contact}>{state.contact}</span>
          {state.secondaryLine ? (
            <span className={styles.handle}>{state.secondaryLine}</span>
          ) : null}
        </div>
      </div>
    </div>
  );
};
