import { LayoutGrid, List, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { GetStudySetsInput } from "@/schema/study-set/get";

export type SortMode = GetStudySetsInput["sort"];
export type ViewMode = "grid" | "list";

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: "recently-opened", label: "Recently Updated" },
  { value: "highest-mastery", label: "Highest Mastery" },
  { value: "most-pdfs", label: "Most PDFs" },
];

const VIEW_OPTIONS = [
  { value: "grid", label: "Grid view", icon: LayoutGrid },
  { value: "list", label: "List view", icon: List },
] as const;

type ToolbarProps = {
  search: string;
  sort: SortMode;
  view: ViewMode;
  onSearchChange: (search: string) => void;
  onSortChange: (sort: SortMode) => void;
  onViewChange: (view: ViewMode) => void;
};

export function StudySetsToolbar({
  search,
  sort,
  view,
  onSearchChange,
  onSortChange,
  onViewChange,
}: ToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative w-full sm:max-w-xs">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={search}
          maxLength={100}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search study sets..."
          aria-label="Search study sets"
          className="bg-card pl-9"
        />
      </div>

      <Select
        items={SORT_OPTIONS}
        value={sort}
        onValueChange={(value) => value && onSortChange(value as SortMode)}
      >
        <SelectTrigger aria-label="Sort study sets" className="w-full sm:w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {SORT_OPTIONS.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <div
        role="group"
        aria-label="View layout"
        className="ml-auto flex gap-1 max-sm:hidden"
      >
        {VIEW_OPTIONS.map(({ value, label, icon: Icon }) => (
          <Button
            key={value}
            variant={view === value ? "secondary" : "ghost"}
            size="icon"
            aria-label={label}
            aria-pressed={view === value}
            onClick={() => onViewChange(value)}
          >
            <Icon aria-hidden="true" />
          </Button>
        ))}
      </div>
    </div>
  );
}
