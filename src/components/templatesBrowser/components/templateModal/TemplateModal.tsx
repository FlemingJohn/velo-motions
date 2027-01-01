"use client";

import React from "react";
import type { TemplateModalProps } from "./TemplateModal.interface";
import styles from "./TemplateModal.module.css";

export const TemplateModal: React.FC<TemplateModalProps> = ({
  template,
  compositionId,
  renderCommand,
  copied,
  onCopy,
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
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
          >
            Close
          </button>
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
            <span className={styles.refPath}>{template.referenceVideo}</span>
            <button
              type="button"
              className={styles.copyButton}
              onClick={onCopy}
            >
              {copied ? "Copied" : "Copy command"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
