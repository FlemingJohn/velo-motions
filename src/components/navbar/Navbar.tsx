import React from "react";
import type { NavbarProps } from "./Navbar.interface";
import styles from "./Navbar.module.css";

export const Navbar: React.FC<NavbarProps> = ({
  brandName,
  links,
  secondaryAction,
  secondaryHref,
  primaryAction,
  primaryHref,
}) => {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a href="#" className={styles.brand}>
          <span className={styles.brandMark}>V</span>
          <span>{brandName}</span>
        </a>

        <nav className={styles.links}>
          {links.map((item) => (
            <a key={item.label} href={item.href} className={styles.link}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href={secondaryHref} className={styles.secondaryButton}>
            {secondaryAction}
          </a>
          <a href={primaryHref} className={styles.primaryButton}>
            {primaryAction}
          </a>
        </div>
      </div>
    </header>
  );
};
