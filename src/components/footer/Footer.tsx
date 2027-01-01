import Link from "next/link";
import React from "react";
import { VeloLogoMark } from "@/shared/components/veloLogoMark/VeloLogoMark";
import type { FooterProps } from "./Footer.interface";
import styles from "./Footer.module.css";

export const Footer: React.FC<FooterProps> = ({
  brandName,
  tagline,
  githubUrl,
  columns,
}) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.topGrid}>
        <div>
          <div className={styles.brandRow}>
            <VeloLogoMark size="small" />
            <span className={styles.brandName}>{brandName}</span>
          </div>
          <p className={styles.tagline}>{tagline}</p>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.socialLink}
            aria-label="GitHub repository"
          >
            <svg viewBox="0 0 16 16" fill="none" className={styles.socialIcon}>
              <path
                d="M8 1.5a6.5 6.5 0 0 0-2.05 12.67c.32.06.44-.14.44-.31v-1.1c-1.8.39-2.18-.87-2.18-.87-.3-.75-.72-.95-.72-.95-.58-.4.04-.39.04-.39.65.05.99.66.99.66.57.99 1.5.7 1.87.54.06-.42.22-.7.4-.86-1.44-.16-2.95-.72-2.95-3.2 0-.71.25-1.29.66-1.74-.07-.16-.29-.82.06-1.71 0 0 .54-.17 1.78.66a6.2 6.2 0 0 1 3.24 0c1.24-.83 1.78-.66 1.78-.66.35.89.13 1.55.06 1.71.41.45.66 1.03.66 1.74 0 2.49-1.51 3.04-2.96 3.2.23.2.44.59.44 1.19v1.77c0 .17.12.38.45.31A6.5 6.5 0 0 0 8 1.5Z"
                fill="currentColor"
              />
            </svg>
          </a>
        </div>

        {columns.map((column) => (
          <div key={column.heading}>
            <h3 className={styles.columnTitle}>{column.heading}</h3>
            <div className={styles.linkList}>
              {column.links.map((link) =>
                link.external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={styles.link}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.bottomBar}>
        <span>MIT License &copy; 2026 {brandName}</span>
        <span>Built with Next.js &amp; Remotion</span>
      </div>
    </footer>
  );
};
