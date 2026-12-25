import Image from "next/image";

import { CheckCircle2, Flame } from "lucide-react";

import { ScrollReveal } from "@/components/shared/MotionPrimitives";
import { Badge } from "@/components/ui/badge";

export function LoginShowcasePanel() {
  return (
    <aside
      aria-label="Study workspace preview"
      className="hidden flex-col justify-between gap-8 border-l border-border bg-muted arch-grid p-8 lg:flex lg:p-10 dark:bg-card/40"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Your Study Workspace
        </span>
        <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
          Keep Making Progress
        </span>
      </div>

      {/* Floating Quiz Mastery Preview Card */}
      <ScrollReveal className="mx-auto w-full max-w-sm">
        <article className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground">
          <header className="flex items-start justify-between gap-3 border-b border-border pb-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium text-muted-foreground">
                Recent Practice
              </span>
              <h2 className="text-lg font-semibold tracking-tight text-card-foreground">
                Biology 101 Midterm
              </h2>
            </div>

            <Badge
              variant="outline"
              className="shrink-0 gap-1.5 border-highlight/40 bg-highlight/15 px-2.5 py-1 text-highlight tabular-nums"
            >
              <Flame strokeWidth={1.5} aria-hidden="true" />
              12-Day Streak
            </Badge>
          </header>

          <div className="flex items-center justify-between gap-4 rounded-lg border border-success/25 bg-success/15 p-3.5">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-semibold text-success">
                Exam Readiness
              </span>
              <span className="text-2xl font-bold tracking-tight text-success tabular-nums">
                94% Mastery
              </span>
            </div>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-success">
              <CheckCircle2
                className="size-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-card-foreground">Cellular Respiration</span>
              <span className="font-medium text-success tabular-nums">
                14/14
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-card-foreground">Mendelian Genetics</span>
              <span className="font-medium text-success tabular-nums">
                11/12
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-border pt-2.5">
              <span className="text-xs font-medium text-muted-foreground">
                Verified PDF Reference
              </span>
              <span className="rounded-full border border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums">
                [Lecture 04, p.11]
              </span>
            </div>
          </div>
        </article>
      </ScrollReveal>

      {/* Bottom Student Quote */}
      <ScrollReveal
        delay={0.08}
        className="mx-auto flex w-full max-w-sm flex-col gap-3 border-t border-border pt-4"
      >
        <p className="text-sm leading-relaxed text-foreground md:text-base">
          &ldquo;PrepWise turned my lecture PDFs into focused quizzes. I knew
          exactly what to revise before my midterm.&rdquo;
        </p>
        <div className="flex items-center gap-3">
          <Image
            src="/images/claire-lin.png"
            alt="Claire Lin"
            width={32}
            height={32}
            className="size-8 rounded-full border border-border object-cover"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">
              Claire Lin
            </span>
            <span className="text-xs text-muted-foreground">
              Biochemistry · MIT
            </span>
          </div>
        </div>
      </ScrollReveal>
    </aside>
  );
}
