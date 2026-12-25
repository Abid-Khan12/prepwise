"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { Bell, BookOpen, FileText, Flame, Menu, Search } from "lucide-react";
import { toast } from "sonner";

import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useAppStore } from "@/components/providers/AppStoreProvider";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function DashboardHeader() {
  const { user, studySets } = useAppStore();
  const [commandOpen, setCommandOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const firstName = user.name.trim().split(/\s+/)[0] || "Student";

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          {/* Mobile Sidebar Trigger */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Open workspace navigation"
                  className="size-10 shrink-0 lg:hidden"
                />
              }
            >
              <Menu strokeWidth={1.5} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="left" className="w-60 p-0 sm:max-w-60">
              <SheetHeader className="sr-only">
                <SheetTitle>Workspace navigation</SheetTitle>
              </SheetHeader>
              <DashboardSidebar
                className="w-full border-r-0"
                onNavigate={() => setMobileMenuOpen(false)}
              />
            </SheetContent>
          </Sheet>

          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
              Good evening, {firstName}
            </h1>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setCommandOpen(true)}
            className="hidden h-9 w-56 justify-between gap-2 bg-card px-3 text-sm font-normal text-muted-foreground hover:bg-accent sm:inline-flex dark:bg-card"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="size-4 shrink-0" strokeWidth={1.5} />
              <span className="truncate">Search PDFs, quizzes...</span>
            </span>
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Open search"
            onClick={() => setCommandOpen(true)}
            className="size-9 text-muted-foreground hover:text-foreground sm:hidden"
          >
            <Search strokeWidth={1.5} aria-hidden="true" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            onClick={() =>
              toast.info("You're all caught up on your study reminders.")
            }
            className="size-9 text-muted-foreground hover:text-foreground"
          >
            <Bell strokeWidth={1.5} aria-hidden="true" />
          </Button>

          <ThemeToggle className="size-9" />

          <Badge
            variant="outline"
            className="hidden gap-1.5 border-highlight/40 bg-highlight/15 px-3 py-1 text-highlight tabular-nums sm:inline-flex"
          >
            <Flame strokeWidth={1.5} aria-hidden="true" />
            {user.streakDays}-Day Streak
          </Badge>
        </div>
      </div>

      {/* Command Search Dialog */}
      <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
        <DialogContent className="sm:max-w-md">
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
                      href={`/study-sets/${set.id}`}
                      onClick={() => setCommandOpen(false)}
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
                      href={`/study-sets/${quiz.studySetId}?mode=exam`}
                      onClick={() => setCommandOpen(false)}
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
    </header>
  );
}
