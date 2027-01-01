import Link from "next/link";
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
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark}>V</span>
          <span>{brandName}</span>
        </Link>

        <nav className={styles.links}>
          {links.map((item) => (
            <Link key={item.label} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href={secondaryHref} className={styles.secondaryButton}>
            {secondaryAction}
          </Link>
          <Link href={primaryHref} className={styles.primaryButton}>
            {primaryAction}
          </Link>
        </div>
      </div>
    </header>
  );
};
