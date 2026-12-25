"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  ArrowRight,
  LayoutGrid,
  List,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { m } from "motion/react";
import { toast } from "sonner";

import { useAppStore } from "@/components/providers/AppStoreProvider";
import { CreateStudySetDialog } from "@/components/study-sets/CreateStudySetDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { pillHighlightTransition } from "@/lib/motion";
import { deleteStudySetRequest } from "@/lib/services/study-sets";
import { cn } from "@/lib/utils";
import type { StudySet } from "@/types/types";

type SortMode = "recent" | "mastery" | "pdfs";
type ViewMode = "grid" | "list";

const SORT_OPTIONS: readonly { value: SortMode; label: string }[] = [
  { value: "recent", label: "Recently Opened" },
  { value: "mastery", label: "Highest Mastery" },
  { value: "pdfs", label: "Most PDFs" },
];

export function StudySetsDirectory() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { studySets, deleteStudySet } = useAppStore();

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("recent");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [dialogOpen, setDialogOpen] = useState(
    () => searchParams.get("new") === "true",
  );
  const [editingSet, setEditingSet] = useState<StudySet | null>(null);

  const filteredSets = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = studySets.filter(
      (set) =>
        !q ||
        set.title.toLowerCase().includes(q) ||
        set.courseCode.toLowerCase().includes(q) ||
        set.subject.toLowerCase().includes(q),
    );

    if (sortBy === "mastery") {
      return [...list].sort((a, b) => b.mastery - a.mastery);
    }
    if (sortBy === "pdfs") {
      return [...list].sort((a, b) => b.sources.length - a.sources.length);
    }
    return list;
  }, [studySets, query, sortBy]);

  function openCreateDialog() {
    setEditingSet(null);
    setDialogOpen(true);
  }

  function openRenameDialog(set: StudySet) {
    setEditingSet(set);
    setDialogOpen(true);
  }

  async function handleDelete(set: StudySet) {
    const res = await deleteStudySetRequest(set.id, set.title);
    if (res.success) {
      deleteStudySet(set.id);
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      {/* Top Header */}
      <div className="flex flex-col gap-4 border-b border-border pb-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              My Study Sets
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Organize your PDFs, AI chats, and quizzes.
            </p>
          </div>
          <Button
            onClick={openCreateDialog}
            className="min-h-10 shrink-0 transition-transform active:scale-[0.98]"
          >
            <Plus
              data-icon="inline-start"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Create Study Set
          </Button>
        </div>

        {/* Search, Sort & View Controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search study sets..."
                aria-label="Search study sets"
                className="h-10 bg-card pl-9 text-sm dark:bg-card"
              />
            </div>

            <Select
              value={sortBy}
              onValueChange={(val) => {
                if (val === "recent" || val === "mastery" || val === "pdfs") {
                  setSortBy(val);
                }
              }}
            >
              <SelectTrigger
                aria-label="Sort study sets"
                className="h-10 w-full bg-card px-3.5 text-sm data-[size=default]:h-10 sm:w-48 dark:bg-card"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Grid / List View Toggle */}
          <div
            role="group"
            aria-label="View layout"
            className="relative inline-grid w-fit grid-cols-2 rounded-lg border border-border bg-muted p-1"
          >
            <m.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md border border-border bg-card"
              animate={{ x: viewMode === "grid" ? "0%" : "100%" }}
              transition={pillHighlightTransition}
            />
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={cn(
                "relative z-10 flex size-8 items-center justify-center rounded-md transition-colors",
                viewMode === "grid"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <LayoutGrid
                className="size-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={cn(
                "relative z-10 flex size-8 items-center justify-center rounded-md transition-colors",
                viewMode === "list"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <List className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Empty Search State */}
      {filteredSets.length === 0 && query.trim().length > 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <p className="text-base font-semibold text-foreground">
            No study sets match &ldquo;{query.trim()}&rdquo;
          </p>
          <p className="text-sm text-muted-foreground">
            Try a different course code, subject, or clear your search filter.
          </p>
          <Button
            variant="outline"
            onClick={() => setQuery("")}
            className="mt-2"
          >
            Clear filters
          </Button>
        </div>
      ) : viewMode === "grid" ? (
        /* 3-Column Grid View */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {/* Dashed Create Card */}
          <button
            type="button"
            onClick={openCreateDialog}
            className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/40 p-6 text-center transition-colors hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground">
              <Plus className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                New Study Set
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Upload PDFs and start studying.
              </p>
            </div>
          </button>

          {/* Study Set Cards */}
          {filteredSets.map((set) => (
            <article
              key={set.id}
              onClick={() => router.push(`/study-sets/${set.id}`)}
              className="group flex min-h-56 cursor-pointer flex-col justify-between gap-5 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary" className="font-medium">
                      {set.subject}
                    </Badge>
                    <span className="font-mono text-xs text-muted-foreground">
                      {set.courseCode}
                    </span>
                  </div>

                  <div onClick={(event) => event.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`Actions for ${set.title}`}
                            className="text-muted-foreground hover:text-foreground"
                          />
                        }
                      >
                        <MoreHorizontal strokeWidth={1.5} aria-hidden="true" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuGroup>
                          <DropdownMenuItem
                            onClick={() => router.push(`/study-sets/${set.id}`)}
                          >
                            <ArrowRight strokeWidth={1.5} aria-hidden="true" />
                            Open Workspace
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => openRenameDialog(set)}
                          >
                            <Pencil strokeWidth={1.5} aria-hidden="true" />
                            Rename
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => void handleDelete(set)}
                          >
                            <Trash2 strokeWidth={1.5} aria-hidden="true" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                <div>
                  <h2 className="text-base font-semibold tracking-tight text-card-foreground group-hover:text-primary">
                    {set.title}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                    {set.sources.length} PDF
                    {set.sources.length === 1 ? "" : "s"} · {set.quizzes.length}{" "}
                    Quiz{set.quizzes.length === 1 ? "" : "zes"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Overall Mastery
                    </span>
                    <span className="font-semibold text-success tabular-nums">
                      {set.mastery}%
                    </span>
                  </div>
                  <Progress value={set.mastery} />
                </div>

                <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
                  <span className="text-muted-foreground tabular-nums">
                    Updated {set.updatedAt}
                  </span>
                  <span className="font-medium text-primary">
                    Open Workspace
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="flex flex-col gap-3">
          {filteredSets.map((set) => (
            <article
              key={set.id}
              onClick={() => router.push(`/study-sets/${set.id}`)}
              className="flex cursor-pointer flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-base font-semibold text-card-foreground">
                    {set.title}
                  </h2>
                  <Badge variant="secondary" className="text-xs">
                    {set.subject}
                  </Badge>
                  <span className="font-mono text-xs text-muted-foreground">
                    {set.courseCode}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {set.sources.length} PDF{set.sources.length === 1 ? "" : "s"}{" "}
                  · {set.quizzes.length} Quiz
                  {set.quizzes.length === 1 ? "" : "zes"} · Updated{" "}
                  {set.updatedAt}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-28">
                  <div className="mb-1 flex justify-between text-xs tabular-nums">
                    <span className="text-muted-foreground">Mastery</span>
                    <span className="font-semibold text-success">
                      {set.mastery}%
                    </span>
                  </div>
                  <Progress value={set.mastery} />
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  render={<Link href={`/study-sets/${set.id}`} />}
                  nativeButton={false}
                  onClick={(event) => event.stopPropagation()}
                >
                  Open
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}

      <CreateStudySetDialog
        key={editingSet?.id ?? (dialogOpen ? "create-open" : "create-closed")}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        editingSet={editingSet}
      />
    </div>
  );
}
