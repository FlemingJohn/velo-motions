"use client";

import React from "react";
import type { FilterBarProps } from "./FilterBar.interface";
import styles from "./FilterBar.module.css";

export const FilterBar: React.FC<FilterBarProps> = ({
  roles,
  activeRole,
  counts,
  searchText,
  onSelectRole,
  onSearchChange,
}) => {
  return (
    <div className={styles.bar}>
      <div className={styles.roleList}>
        {roles.map((role) => {
          const isActive = role === activeRole;
          const pillClass = isActive
            ? `${styles.pill} ${styles.pillActive}`
            : styles.pill;

          return (
            <button
              key={role}
              type="button"
              className={pillClass}
              onClick={() => onSelectRole(role)}
            >
              <span>{role}</span>
              <span className={styles.count}>{counts[role]}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.searchWrap}>
        <input
          type="text"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search scenes (e.g. orbit, dial, chat)..."
          className={styles.searchInput}
        />
      </div>
    </div>
  );
};
