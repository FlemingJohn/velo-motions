"use client";

import { useEffect, useMemo, useState } from "react";
import type { VideoTemplateInfo } from "@/remotion/registry";
import type {
  AssetFilter,
  RoleFilter,
  SortOption,
} from "./components/filterBar/FilterBar.interface";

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

function isRoleFilter(value: string | null): value is RoleFilter {
  return value !== null && ROLE_FILTERS.includes(value as RoleFilter);
}

export function useTemplatesBrowser(templates: VideoTemplateInfo[]) {
  const [activeRole, setActiveRole] = useState<RoleFilter>("All");
  const [assetFilter, setAssetFilter] = useState<AssetFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [searchText, setSearchText] = useState("");
  const [selectedTemplate, setSelectedTemplate] =
    useState<VideoTemplateInfo | null>(null);
  const [copiedField, setCopiedField] = useState<"command" | "id" | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get("role");
    if (isRoleFilter(roleParam)) {
      setActiveRole(roleParam);
    }
  }, []);

  const selectRole = (role: RoleFilter) => {
    setActiveRole(role);
    const url = new URL(window.location.href);
    if (role === "All") {
      url.searchParams.delete("role");
    } else {
      url.searchParams.set("role", role);
    }
    window.history.replaceState({}, "", url.toString());
  };

  const resetFilters = () => {
    selectRole("All");
    setAssetFilter("all");
    setSortBy("default");
    setSearchText("");
  };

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

    const list = templates.filter((template) => {
      const matchesRole =
        activeRole === "All" || template.category === activeRole;
      const matchesAsset =
        assetFilter === "all" ||
        (assetFilter === "ui" ? template.usesProductUi : !template.usesProductUi);
      const matchesQuery =
        !query ||
        template.name.toLowerCase().includes(query) ||
        template.id.includes(query) ||
        template.summary.toLowerCase().includes(query) ||
        template.category.toLowerCase().includes(query);

      return matchesRole && matchesAsset && matchesQuery;
    });

    if (sortBy === "az") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "shortest") {
      return [...list].sort(
        (a, b) => a.defaultDurationInFrames - b.defaultDurationInFrames
      );
    }
    if (sortBy === "longest") {
      return [...list].sort(
        (a, b) => b.defaultDurationInFrames - a.defaultDurationInFrames
      );
    }
    return list;
  }, [templates, activeRole, assetFilter, sortBy, searchText]);

  const selectedIndex = selectedTemplate
    ? filteredTemplates.findIndex((item) => item.id === selectedTemplate.id)
    : -1;

  const hasPrev = selectedIndex > 0;
  const hasNext =
    selectedIndex >= 0 && selectedIndex < filteredTemplates.length - 1;

  const goPrev = () => {
    if (hasPrev) {
      setCopiedField(null);
      setSelectedTemplate(filteredTemplates[selectedIndex - 1]);
    }
  };

  const goNext = () => {
    if (hasNext) {
      setCopiedField(null);
      setSelectedTemplate(filteredTemplates[selectedIndex + 1]);
    }
  };

  useEffect(() => {
    if (!selectedTemplate) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCopiedField(null);
        setSelectedTemplate(null);
      } else if (event.key === "ArrowLeft" && selectedIndex > 0) {
        setCopiedField(null);
        setSelectedTemplate(filteredTemplates[selectedIndex - 1]);
      } else if (
        event.key === "ArrowRight" &&
        selectedIndex >= 0 &&
        selectedIndex < filteredTemplates.length - 1
      ) {
        setCopiedField(null);
        setSelectedTemplate(filteredTemplates[selectedIndex + 1]);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedTemplate, selectedIndex, filteredTemplates]);

  const compositionId = selectedTemplate
    ? toCompositionId(selectedTemplate.id)
    : "";

  const renderCommand = selectedTemplate
    ? `npm.cmd run render -- ${compositionId} out/${selectedTemplate.id}.mp4`
    : "";

  const sourceUrl = selectedTemplate
    ? `https://wevi.ai/templates/${selectedTemplate.id}`
    : "";

  const selectTemplate = (template: VideoTemplateInfo) => {
    setCopiedField(null);
    setSelectedTemplate(template);
  };

  const closeModal = () => {
    setCopiedField(null);
    setSelectedTemplate(null);
  };

  const copyCommand = () => {
    if (!renderCommand) {
      return;
    }
    navigator.clipboard?.writeText(renderCommand);
    setCopiedField("command");
  };

  const copyId = () => {
    if (!compositionId) {
      return;
    }
    navigator.clipboard?.writeText(compositionId);
    setCopiedField("id");
  };

  return {
    activeRole,
    selectRole,
    assetFilter,
    setAssetFilter,
    sortBy,
    setSortBy,
    searchText,
    setSearchText,
    resetFilters,
    counts,
    filteredTemplates,
    selectedTemplate,
    compositionId,
    renderCommand,
    sourceUrl,
    hasPrev,
    hasNext,
    copiedField,
    selectTemplate,
    closeModal,
    goPrev,
    goNext,
    copyCommand,
    copyId,
  };
}
