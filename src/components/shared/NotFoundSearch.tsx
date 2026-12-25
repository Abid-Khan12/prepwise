"use client";

import { useState } from "react";

import { Search } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { errorFadeVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function NotFoundSearch() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setError("Enter a keyword to search your study materials.");
      return;
    }

    setError(null);
    toast.info("Search is coming soon — try browsing your study sets.");
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full max-w-md flex-col gap-1.5"
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted-foreground"
        >
          <Search className="size-4" strokeWidth={1.5} />
        </span>
        <Input
          type="search"
          name="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            if (error) setError(null);
          }}
          aria-label="Search PDFs, study sets, or quizzes"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "not-found-search-error" : undefined}
          placeholder="Search PDFs, study sets, or quizzes..."
          className={cn(
            "h-11 bg-card pr-4 pl-10 text-sm dark:bg-card",
            error &&
              "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30",
          )}
        />
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <m.p
            key={error}
            id="not-found-search-error"
            role="alert"
            variants={errorFadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-left text-xs font-medium text-destructive"
          >
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </form>
  );
}
