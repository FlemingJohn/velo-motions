"use client";

import React from "react";
import type { TemplateModalProps } from "./TemplateModal.interface";
import styles from "./TemplateModal.module.css";

export const TemplateModal: React.FC<TemplateModalProps> = ({
  template,
  compositionId,
  renderCommand,
  sourceUrl,
  hasPrev,
  hasNext,
  copiedField,
  onCopyCommand,
  onCopyId,
  onPrev,
  onNext,
  onClose,
}) => {
  const seconds = (template.defaultDurationInFrames / 30).toFixed(1);
  const previewSrc = `/previews/${template.id}.gif`;

  return (
    <div
      className={styles.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.dialog} role="dialog" aria-modal="true">
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <h2 className={styles.title}>{template.name}</h2>
            <span className={styles.metaChip}>{compositionId}</span>
          </div>
          <div className={styles.headerActions}>
            <button
              type="button"
              className={styles.navButton}
              disabled={!hasPrev}
              onClick={onPrev}
              aria-label="Previous template"
            >
              &larr;
            </button>
            <button
              type="button"
              className={styles.navButton}
              disabled={!hasNext}
              onClick={onNext}
              aria-label="Next template"
            >
              &rarr;
            </button>
            <button
              type="button"
              className={styles.closeButton}
              onClick={onClose}
            >
              Esc · Close
            </button>
          </div>
        </div>

        <div className={styles.previewWrap}>
          <img
            src={previewSrc}
            alt={template.name}
            className={styles.previewImage}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.metaRow}>
            <span className={`${styles.metaChip} ${styles.metaAccent}`}>
              {template.category}
            </span>
            <span className={styles.metaChip}>
              {template.defaultDurationInFrames} frames ({seconds}s)
            </span>
            <span className={styles.metaChip}>
              {template.usesProductUi ? "Real UI" : "Text / FX"}
            </span>
          </div>

          <p className={styles.summary}>{template.summary}</p>

          <div className={styles.commandBlock}>
            <span className={styles.commandLabel}>CLI Render Command</span>
            <div className={styles.commandBox}>
              <code>{renderCommand}</code>
            </div>
          </div>

          <div className={styles.bottomRow}>
            <div className={styles.refGroup}>
              <span className={styles.refPath}>{template.referenceVideo}</span>
              <a
                href={sourceUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.sourceLink}
              >
                Reference on wevi.ai &rarr;
              </a>
            </div>
            <div className={styles.buttonGroup}>
              <button
                type="button"
                className={styles.copyIdButton}
                onClick={onCopyId}
              >
                {copiedField === "id" ? "ID copied" : "Copy ID"}
              </button>
              <button
                type="button"
                className={styles.copyButton}
                onClick={onCopyCommand}
              >
                {copiedField === "command" ? "Copied" : "Copy command"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
