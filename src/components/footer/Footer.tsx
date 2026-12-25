import React from "react";
import type { FooterProps } from "./Footer.interface";
import styles from "./Footer.module.css";

export const Footer: React.FC<FooterProps> = ({
  brandName,
  tagline,
  columns,
}) => {
  return (
    <footer className={styles.footer}>
      <div>
        <div className={styles.brandName}>{brandName}</div>
        <p className={styles.tagline}>{tagline}</p>
      </div>

      {columns.map((column) => (
        <div key={column.heading}>
          <h3 className={styles.columnTitle}>{column.heading}</h3>
          <div className={styles.linkList}>
            {column.links.map((link) => (
              <a key={link.label} href={link.href} className={styles.link}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ))}
    </footer>
  );
};
