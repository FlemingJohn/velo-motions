import React from "react";
import { PromptBox } from "./components/promptBox/PromptBox";
import type { HeroSectionProps } from "./HeroSection.interface";
import styles from "./HeroSection.module.css";

export const HeroSection: React.FC<HeroSectionProps> = ({
  eyebrow,
  headlineLineOne,
  headlineLineTwo,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  promptPlaceholder,
  promptChips,
}) => {
  return (
    <section className={styles.section}>
      <div className={styles.topContent}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1 className={styles.headline}>
          {headlineLineOne}
          <br />
          {headlineLineTwo}
        </h1>
        <p className={styles.subtitle}>{subtitle}</p>
        <div className={styles.actions}>
          <a href={primaryHref} className={styles.primaryButton}>
            {primaryLabel}
          </a>
          <a href={secondaryHref} className={styles.secondaryButton}>
            {secondaryLabel}
          </a>
        </div>
      </div>

      <PromptBox placeholder={promptPlaceholder} chips={promptChips} />
    </section>
  );
};
