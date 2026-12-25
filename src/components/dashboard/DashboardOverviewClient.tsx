"use client";

import Link from "next/link";

import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Clock,
  FileText,
  TrendingUp,
} from "lucide-react";

import { MasteryChart } from "@/components/dashboard/MasteryChart";
import { WeakTopicsCard } from "@/components/dashboard/WeakTopicsCard";
import { useAppStore } from "@/components/providers/AppStoreProvider";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DashboardOverviewClient() {
  const { studySets } = useAppStore();

  const totalQuizzes = studySets.reduce(
    (sum, set) => sum + set.quizzes.length,
    0,
  );
  const totalPdfs = studySets.reduce((sum, set) => sum + set.sources.length, 0);
  const averageMastery =
    studySets.length > 0
      ? Math.round(
          studySets.reduce((sum, set) => sum + set.mastery, 0) /
            studySets.length,
        )
      : 0;
  const recentSets = studySets.slice(0, 3);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 lg:gap-8">
      {/* Top KPI Row */}
      <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StaggerItem>
          <article className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Quizzes Completed</span>
              <CheckSquare
                className="size-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-3xl font-bold tracking-tight text-card-foreground tabular-nums">
                {totalQuizzes}
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                across {studySets.length} sets
              </span>
            </div>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Average Mastery</span>
              <TrendingUp
                className="size-4 shrink-0 text-success"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-3xl font-bold tracking-tight text-card-foreground tabular-nums">
                {averageMastery}%
              </span>
              <Badge
                variant="outline"
                className="border-success/30 bg-success/15 text-success tabular-nums"
              >
                +4.2% wk
              </Badge>
            </div>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>PDFs Processed</span>
              <FileText
                className="size-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-3xl font-bold tracking-tight text-card-foreground tabular-nums">
                {totalPdfs}
              </span>
              <span className="text-xs text-muted-foreground">Documents</span>
            </div>
          </article>
        </StaggerItem>

        <StaggerItem>
          <article className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Study Time This Week</span>
              <Clock
                className="size-4 shrink-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-3xl font-bold tracking-tight text-card-foreground tabular-nums">
                6h 40m
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">
                8h goal
              </span>
            </div>
          </article>
        </StaggerItem>
      </StaggerGroup>

      {/* Middle Split Row (65% / 35% desktop) */}
      <ScrollReveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <MasteryChart />
          </div>
          <div className="lg:col-span-4">
            <WeakTopicsCard />
          </div>
        </div>
      </ScrollReveal>

      {/* Bottom Row: Recent Study Sets */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Recent Study Sets
          </h2>
          <Link
            href="/study-sets"
            className="text-sm font-medium text-primary hover:underline"
          >
            View All
          </Link>
        </div>

        <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {recentSets.map((set) => {
            const masteryTone =
              set.mastery >= 80
                ? "border-success/30 bg-success/15 text-success"
                : set.mastery >= 65
                  ? "border-highlight/40 bg-highlight/15 text-highlight"
                  : "border-destructive/30 bg-destructive/15 text-destructive";

            return (
              <StaggerItem key={set.id}>
                <article className="flex h-full flex-col justify-between gap-5 rounded-xl border border-border bg-card p-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
                        <BookOpen
                          className="size-4"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </span>
                      <Badge
                        variant="outline"
                        className={cn("tabular-nums", masteryTone)}
                      >
                        {set.mastery}% Mastery
                      </Badge>
                    </div>

                    <div className="flex flex-col gap-1">
                      <h3 className="text-base font-semibold tracking-tight text-card-foreground">
                        {set.title}
                      </h3>
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {set.courseCode} · {set.sources.length} PDF
                        {set.sources.length === 1 ? "" : "s"} ·{" "}
                        {set.quizzes.length} Quiz
                        {set.quizzes.length === 1 ? "" : "zes"}
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    render={<Link href={`/study-sets/${set.id}`} />}
                    nativeButton={false}
                    className="min-h-10 w-full transition-transform active:scale-[0.98]"
                  >
                    Open Workspace
                    <ArrowRight
                      data-icon="inline-end"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Button>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>
    </div>
  );
}
