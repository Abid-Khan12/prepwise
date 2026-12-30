"use client";

import { useState } from "react";

import { CreateStudySetButton } from "@/components/study-sets/create-study-set-button";
import { StudySetItem } from "@/components/study-sets/study-set-item";
import {
  type SortMode,
  StudySetsToolbar,
  type ViewMode,
} from "@/components/study-sets/study-sets-toolbar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebounce } from "@/hooks/use-debounce";
import { useStudySets } from "@/hooks/use-study-sets";
import { cn } from "@/lib/utils";

export function StudySetsDirectory() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortMode>("recently-opened");
  const [view, setView] = useState<ViewMode>("grid");
  const [page, setPage] = useState(1);
  const query = useDebounce(search.trim());

  const { data, isPending, isError, refetch } = useStudySets({
    search: query,
    sort,
    page,
  });

  const layout = cn(
    "grid grid-cols-1 gap-4",
    view === "grid" && "md:grid-cols-2 xl:grid-cols-3",
  );

  function renderContent() {
    if (isPending) {
      return (
        <div className={layout}>
          {[1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-52" />
          ))}
        </div>
      );
    }

    if (isError) {
      return (
        <div role="alert" className="space-y-3 text-center">
          <p>Couldn&apos;t load your study sets.</p>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      );
    }

    if (data.studySets.length === 0) {
      return (
        <p className="rounded-xl border border-dashed p-12 text-center text-muted-foreground">
          {query ? `No study sets match "${query}".` : "No study sets yet."}
        </p>
      );
    }

    return (
      <div className={layout}>
        {data.studySets.map((studySet) => (
          <StudySetItem
            key={studySet.id}
            studySet={studySet}
            isList={view === "list"}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <header className="flex flex-col gap-4 border-b pb-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">My Study Sets</h1>
            <p className="text-sm text-muted-foreground">
              Organize your PDFs, AI chats, and quizzes.
            </p>
          </div>
          <CreateStudySetButton />
        </div>
        <StudySetsToolbar
          search={search}
          sort={sort}
          view={view}
          onViewChange={setView}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          onSortChange={(value) => {
            setSort(value);
            setPage(1);
          }}
        />
      </header>

      {renderContent()}

      {data && data.pagination.totalPages > 1 && (
        <nav aria-label="Pagination" className="flex justify-center gap-2">
          <Button
            variant="outline"
            disabled={!data.pagination.hasPreviousPage}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            disabled={!data.pagination.hasNextPage}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </nav>
      )}
    </div>
  );
}
