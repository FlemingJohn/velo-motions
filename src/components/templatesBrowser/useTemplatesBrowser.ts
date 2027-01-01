"use client";

import { useMemo, useState } from "react";
import type { VideoTemplateInfo } from "@/remotion/registry";
import type { RoleFilter } from "./components/filterBar/FilterBar.interface";

export const ROLE_FILTERS: RoleFilter[] = [
  "All",
  "Opener",
  "Problem",
  "Transition",
  "Feature",
  "Ending",
];

function toCompositionId(slug: string): string {
  if (slug === "3d-ui-hover") {
    return "UiHover3D";
  }
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function useTemplatesBrowser(templates: VideoTemplateInfo[]) {
  const [activeRole, setActiveRole] = useState<RoleFilter>("All");
  const [searchText, setSearchText] = useState("");
  const [selectedTemplate, setSelectedTemplate] =
    useState<VideoTemplateInfo | null>(null);
  const [copied, setCopied] = useState(false);

  const counts = useMemo(() => {
    const map: Record<RoleFilter, number> = {
      All: templates.length,
      Opener: 0,
      Problem: 0,
      Transition: 0,
      Feature: 0,
      Ending: 0,
    };

    for (const template of templates) {
      map[template.category] += 1;
    }

    return map;
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return templates.filter((template) => {
      const matchesRole =
        activeRole === "All" || template.category === activeRole;
      const matchesQuery =
        !query ||
        template.name.toLowerCase().includes(query) ||
        template.id.includes(query) ||
        template.summary.toLowerCase().includes(query) ||
        template.category.toLowerCase().includes(query);

      return matchesRole && matchesQuery;
    });
  }, [templates, activeRole, searchText]);

  const compositionId = selectedTemplate
    ? toCompositionId(selectedTemplate.id)
    : "";

  const renderCommand = selectedTemplate
    ? `npm.cmd run render -- ${compositionId} out/${selectedTemplate.id}.mp4`
    : "";

  const selectTemplate = (template: VideoTemplateInfo) => {
    setCopied(false);
    setSelectedTemplate(template);
  };

  const closeModal = () => {
    setCopied(false);
    setSelectedTemplate(null);
  };

  const copyCommand = () => {
    if (!renderCommand) {
      return;
    }
    navigator.clipboard?.writeText(renderCommand);
    setCopied(true);
  };

  return {
    activeRole,
    setActiveRole,
    searchText,
    setSearchText,
    counts,
    filteredTemplates,
    selectedTemplate,
    compositionId,
    renderCommand,
    copied,
    selectTemplate,
    closeModal,
    copyCommand,
  };
}
