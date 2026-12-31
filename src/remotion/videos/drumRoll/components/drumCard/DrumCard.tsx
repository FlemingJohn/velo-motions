import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { DrumCardProps } from "./DrumCard.interface";
import styles from "./DrumCard.module.css";

const AVATAR_SURFACES = ["#e5e9ef", "#dde5e0", "#e9ecf1", "#e1e7e3"];
const AVATAR_INKS = ["#2f3640", "#27362b", "#3a424e", "#2d343d"];

export const DrumCard: React.FC<DrumCardProps> = ({ brand, state }) => {
  const isHighlighted = state.isSelectedHighlight > 0.35;
  const borderColor = isHighlighted
    ? `${brand.primaryColor}48`
    : "rgba(15, 23, 42, 0.06)";
  const tagColor = isHighlighted ? brand.primaryColor : brand.secondaryTextColor;
  const avatarBg = isHighlighted
    ? `${brand.accentColor}44`
    : AVATAR_SURFACES[state.avatarTone] ?? AVATAR_SURFACES[0];
  const avatarInk = isHighlighted
    ? brand.primaryColor
    : AVATAR_INKS[state.avatarTone] ?? AVATAR_INKS[0];

  const cardRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--card-border": borderColor,
    "--title-color": brand.textColor,
    "--tag-color": tagColor,
    "--avatar-bg": avatarBg,
    "--avatar-ink": avatarInk,
    "--card-x": `${state.offsetX}px`,
    "--card-y": `${state.offsetY}px`,
    "--card-z": `${state.offsetZ}px`,
    "--card-rx": `${state.rotateX}deg`,
    "--card-ry": `${state.rotateY}deg`,
    "--card-scale": String(state.scale),
    "--card-opacity": String(state.opacity),
    "--card-z-index": String(state.zIndex),
  });

  return (
    <div ref={cardRef} className={styles.card}>
      <div className={styles.avatar} aria-hidden="true">
        <svg className={styles.silhouette} viewBox="0 0 118 118">
          <circle className={styles.silhouetteBody} cx="59" cy="44" r="21" />
          <path
            className={styles.silhouetteBody}
            d="M17 110 C19 82, 36 69, 59 69 C82 69, 99 82, 101 110 Z"
          />
        </svg>
      </div>
      <div className={styles.copy}>
        <span className={styles.tag}>{state.tag}</span>
        <span className={styles.title}>{state.title}</span>
      </div>
    </div>
  );
};
