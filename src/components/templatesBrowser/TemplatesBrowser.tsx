"use client";

import React from "react";
import { FilterBar } from "./components/filterBar/FilterBar";
import { TemplateCard } from "./components/templateCard/TemplateCard";
import { TemplateModal } from "./components/templateModal/TemplateModal";
import type { TemplatesBrowserProps } from "./TemplatesBrowser.interface";
import styles from "./TemplatesBrowser.module.css";
import { ROLE_FILTERS, useTemplatesBrowser } from "./useTemplatesBrowser";

export const TemplatesBrowser: React.FC<TemplatesBrowserProps> = ({
  templates,
}) => {
  const browser = useTemplatesBrowser(templates);

  return (
    <section className={styles.section}>
      <FilterBar
        roles={ROLE_FILTERS}
        activeRole={browser.activeRole}
        counts={browser.counts}
        assetFilter={browser.assetFilter}
        sortBy={browser.sortBy}
        searchText={browser.searchText}
        onSelectRole={browser.selectRole}
        onAssetFilterChange={browser.setAssetFilter}
        onSortChange={browser.setSortBy}
        onSearchChange={browser.setSearchText}
      />

      <div className={styles.statusBar}>
        <span>
          Showing {browser.filteredTemplates.length} of {templates.length}{" "}
          templates
        </span>
        <span>
          Looping <span className={styles.accent}>672x378</span> previews from{" "}
          <span className={styles.accent}>registry.ts</span>
        </span>
      </div>

      {browser.filteredTemplates.length > 0 ? (
        <div className={styles.grid}>
          {browser.filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onSelect={browser.selectTemplate}
            />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <span>No matching scenes found.</span>
          <button
            type="button"
            className={styles.resetButton}
            onClick={browser.resetFilters}
          >
            Reset filters
          </button>
        </div>
      )}

      {browser.selectedTemplate ? (
        <TemplateModal
          template={browser.selectedTemplate}
          compositionId={browser.compositionId}
          renderCommand={browser.renderCommand}
          sourceUrl={browser.sourceUrl}
          hasPrev={browser.hasPrev}
          hasNext={browser.hasNext}
          copiedField={browser.copiedField}
          onCopyCommand={browser.copyCommand}
          onCopyId={browser.copyId}
          onPrev={browser.goPrev}
          onNext={browser.goNext}
          onClose={browser.closeModal}
        />
      ) : null}
    </section>
  );
};
