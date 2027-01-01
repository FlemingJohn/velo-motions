import type { VideoCategory } from "@/shared/types/template";

export type RoleFilter = "All" | VideoCategory;
export type AssetFilter = "all" | "ui" | "fx";
export type SortOption = "default" | "az" | "shortest" | "longest";

export interface FilterBarProps {
  roles: RoleFilter[];
  activeRole: RoleFilter;
  counts: Record<RoleFilter, number>;
  assetFilter: AssetFilter;
  sortBy: SortOption;
  searchText: string;
  onSelectRole: (role: RoleFilter) => void;
  onAssetFilterChange: (value: AssetFilter) => void;
  onSortChange: (value: SortOption) => void;
  onSearchChange: (value: string) => void;
}
