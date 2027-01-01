"use client";

import React from "react";
import type { VideoCategory } from "@/shared/types/template";
import type { TemplateCardProps } from "./TemplateCard.interface";
import styles from "./TemplateCard.module.css";

const ROLE_STYLE: Record<VideoCategory, string> = {
  Opener: styles.roleOpener,
  Problem: styles.roleProblem,
  Transition: styles.roleTransition,
  Feature: styles.roleFeature,
  Ending: styles.roleEnding,
};

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  onSelect,
}) => {
  const seconds = (template.defaultDurationInFrames / 30).toFixed(1);
  const previewSrc = `/previews/${template.id}.gif`;

  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onSelect(template)}
    >
      <div className={styles.previewWrap}>
        <img
          src={previewSrc}
          alt={template.name}
          loading="lazy"
          className={styles.previewImage}
        />
        <span className={`${styles.roleBadge} ${ROLE_STYLE[template.category]}`}>
          {template.category}
        </span>
        <span className={styles.durationBadge}>{seconds}s</span>
      </div>

      <div className={styles.body}>
        <div className={styles.topRow}>
          <h2 className={styles.name}>{template.name}</h2>
          <span className={styles.typeLabel}>
            {template.usesProductUi ? "UI" : "Text/FX"}
          </span>
        </div>
        <p className={styles.summary}>{template.summary}</p>
        <div className={styles.footerRow}>
          <span className={styles.frameCount}>
            {template.defaultDurationInFrames} frames
          </span>
          <span className={styles.actionLabel}>View details &rarr;</span>
        </div>
      </div>
    </button>
  );
};
