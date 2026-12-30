"use client";

import Link from "next/link";

import { useAppStore } from "@/components/providers/AppStoreProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function WeakTopicsCard() {
  const { weakTopics } = useAppStore();

  return (
    <article className="flex h-full flex-col gap-5 rounded-xl border border-border bg-card p-5 xl:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight text-card-foreground">
          Weak Topics to Review
        </h2>
        <Badge
          variant="outline"
          className="border-destructive/30 bg-destructive/15 text-destructive tabular-nums"
        >
          {weakTopics.length} Topics
        </Badge>
      </div>

      {weakTopics.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm font-medium text-foreground">All caught up!</p>
          <p className="mt-1 text-xs text-muted-foreground">
            No weak topics flagged right now.
          </p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-4">
          {weakTopics.slice(0, 4).map((item) => {
            const isCritical = item.mastery < 60;
            return (
              <div
                key={item.id}
                className="flex flex-col gap-2.5 border-b border-border pb-4 last:border-b-0 last:pb-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-card-foreground">
                      {item.topic}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.studySetTitle}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 tabular-nums",
                      isCritical
                        ? "border-destructive/30 bg-destructive/15 text-destructive"
                        : "border-highlight/40 bg-highlight/15 text-highlight",
                    )}
                  >
                    {item.mastery}%
                  </Badge>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      isCritical ? "bg-destructive" : "bg-highlight",
                    )}
                    style={{
                      width: `${Math.max(8, Math.min(100, item.mastery))}%`,
                    }}
                  />
                </div>

                <div className="flex justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    render={
                      <Link href={`/dashboard/study-sets/${item.studySetId}?mode=exam`} />
                    }
                    nativeButton={false}
                    className="h-8 text-xs transition-transform active:scale-[0.98]"
                  >
                    Practice 5 Qs
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
