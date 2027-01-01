import type { VideoCategory } from "@/shared/types/template";

export type RoleFilter = "All" | VideoCategory;

export interface FilterBarProps {
  roles: RoleFilter[];
  activeRole: RoleFilter;
  counts: Record<RoleFilter, number>;
  searchText: string;
  onSelectRole: (role: RoleFilter) => void;
  onSearchChange: (value: string) => void;
}
