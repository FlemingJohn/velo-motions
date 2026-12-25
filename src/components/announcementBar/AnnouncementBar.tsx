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
      <span>{text}</span>
      <a href={href} className={styles.link}>
        {linkLabel}
      </a>
    </div>
  );
};
