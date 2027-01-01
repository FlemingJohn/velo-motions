import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LeadPillProps } from "./LeadPill.interface";
import styles from "./LeadPill.module.css";

export const LeadPill: React.FC<LeadPillProps> = ({ brand, state }) => {
  const avatarBg =
    state.toneIndex === 1
      ? `${brand.accentColor}45`
      : state.toneIndex === 3
        ? "#dfe4ea"
        : "#eceff3";
  const avatarInk =
    state.toneIndex === 1
      ? brand.primaryColor
      : state.toneIndex === 2
        ? "#64748b"
        : "#2a313c";
  const nameColor =
    state.toneIndex === 2 ? brand.secondaryTextColor : brand.textColor;

  const pillRef = useCssVariables<HTMLDivElement>({
    "--pill-x": `${state.x}px`,
    "--pill-y": `${state.y}px`,
    "--pill-z": String(state.zIndex),
    "--pill-scale": String(state.scale),
    "--pill-opacity": String(state.opacity),
    "--pill-blur": state.blur > 0.1 ? `blur(${state.blur}px)` : "none",
    "--card-color": brand.cardColor,
    "--avatar-bg": avatarBg,
    "--avatar-ink": avatarInk,
    "--name-color": nameColor,
  });

  return (
    <div ref={pillRef} className={styles.pill}>
      <div className={styles.avatar} aria-hidden="true">
        <svg className={styles.silhouette} viewBox="0 0 78 78">
          <circle className={styles.silhouetteBody} cx="39" cy="29" r="14" />
          <path
            className={styles.silhouetteBody}
            d="M11 73 C13 54, 24 45, 39 45 C54 45, 65 54, 67 73 Z"
          />
        </svg>
      </div>
      <span className={styles.name}>{state.name}</span>
    </div>
  );
};
