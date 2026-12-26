"use client";

import { useState } from "react";

import { Bell, Menu, Search } from "lucide-react";
import { toast } from "sonner";

import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/use-current-user";

import { CommandSearch } from "./command-search";

export function DashboardHeader() {
  const { isLoading, user } = useCurrentUser();
  const [commandOpen, setCommandOpen] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 xl:px-8">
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
            <h1 className="flex min-w-0 items-center gap-1.5 text-lg font-semibold tracking-tight text-foreground max-sm:hidden">
              <span className="shrink-0">Good evening,</span>
              {isLoading ? (
                <Skeleton className="h-8 w-20" />
              ) : (
                user && <span className="truncate">{user.name ?? "there"}</span>
              )}
            </h1>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setCommandOpen(true)}
            className="hidden w-56 justify-between gap-2 bg-card px-3 text-sm font-normal text-muted-foreground hover:bg-accent sm:inline-flex dark:bg-card"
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
        </div>
      </div>

      {/* Command Search Dialog */}
      <CommandSearch open={commandOpen} onOpenChange={setCommandOpen} />
    </header>
  );
}
