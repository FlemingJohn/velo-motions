import Link from "next/link";
import React from "react";
import type { AnnouncementBarProps } from "./AnnouncementBar.interface";
import styles from "./AnnouncementBar.module.css";

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  text,
  linkLabel,
  href,
}) => {
  return (
    <div className={styles.bar}>
      <span className={styles.dot} aria-hidden="true" />
      <span>{text}</span>
      <Link href={href} className={styles.link}>
        {linkLabel} &rarr;
      </Link>
    </div>
  );
};
