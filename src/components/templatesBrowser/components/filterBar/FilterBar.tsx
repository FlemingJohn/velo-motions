"use client";

import React from "react";
import type {
  AssetFilter,
  FilterBarProps,
  SortOption,
} from "./FilterBar.interface";
import styles from "./FilterBar.module.css";

export const FilterBar: React.FC<FilterBarProps> = ({
  roles,
  activeRole,
  counts,
  assetFilter,
  sortBy,
  searchText,
  onSelectRole,
  onAssetFilterChange,
  onSortChange,
  onSearchChange,
}) => {
  return (
    <div className={styles.bar}>
      <div className={styles.topRow}>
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

        <div className={styles.controlsRow}>
          <select
            value={assetFilter}
            onChange={(event) =>
              onAssetFilterChange(event.target.value as AssetFilter)
            }
            aria-label="Filter by asset type"
            className={styles.select}
          >
            <option value="all">All types</option>
            <option value="ui">Real UI</option>
            <option value="fx">Text / FX</option>
          </select>

          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            aria-label="Sort templates"
            className={styles.select}
          >
            <option value="default">Story order</option>
            <option value="az">Name (A–Z)</option>
            <option value="shortest">Shortest first</option>
            <option value="longest">Longest first</option>
          </select>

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
      </div>
    </div>
  );
};
