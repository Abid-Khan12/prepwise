import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { BookOpen, FileText } from "lucide-react";

import { useAppStore } from "@/components/providers/AppStoreProvider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type CommandSearchProps = {
  open: boolean;
  onOpenChange: (prev: boolean) => void;
};

export function CommandSearch({ open, onOpenChange }: CommandSearchProps) {
  const { studySets } = useAppStore();
  const [searchQuery, setSearchQuery] = useState("");
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenChange, open]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const sets = studySets.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.courseCode.toLowerCase().includes(q) ||
        s.subject.toLowerCase().includes(q),
    );
    const quizzes = studySets.flatMap((s) =>
      s.quizzes
        .filter((quiz) => !q || quiz.title.toLowerCase().includes(q))
        .map((quiz) => ({
          id: quiz.id,
          title: quiz.title,
          studySetId: s.id,
          courseCode: s.courseCode,
        })),
    );
    return { sets, quizzes };
  }, [searchQuery, studySets]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Quick Jump</DialogTitle>
          <DialogDescription>
            Search your study sets and practice quizzes.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <Input
            autoFocus
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Filter by course, title, or quiz..."
            className="h-10 bg-card dark:bg-card"
          />
          <div className="flex max-h-72 flex-col gap-3 overflow-y-auto">
            {searchResults.sets.length > 0 && (
              <div className="flex flex-col gap-1">
                <span className="px-2 text-xs font-semibold text-muted-foreground uppercase">
                  Study Sets
                </span>
                {searchResults.sets.map((set) => (
                  <Link
                    key={set.id}
                    href={`/dashboard/study-sets/${set.id}`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    <span className="flex items-center gap-2 truncate text-foreground">
                      <BookOpen
                        className="size-4 shrink-0 text-primary"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="truncate">{set.title}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                      {set.courseCode}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {searchResults.quizzes.length > 0 && (
              <div className="flex flex-col gap-1">
                <span className="px-2 text-xs font-semibold text-muted-foreground uppercase">
                  Quizzes
                </span>
                {searchResults.quizzes.map((quiz) => (
                  <Link
                    key={quiz.id}
                    href={`/dashboard/study-sets/${quiz.studySetId}?mode=exam`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    <span className="flex items-center gap-2 truncate text-foreground">
                      <FileText
                        className="size-4 shrink-0 text-muted-foreground"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="truncate">{quiz.title}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                      {quiz.courseCode}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {searchResults.sets.length === 0 &&
              searchResults.quizzes.length === 0 && (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No matching study sets or quizzes found.
                </p>
              )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
