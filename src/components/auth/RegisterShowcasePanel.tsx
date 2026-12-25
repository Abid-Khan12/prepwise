import { Check, CheckCircle2 } from "lucide-react";

import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";

const INCLUDED_FEATURES = [
  "Quick PDF Analysis",
  "AI Answers with Citations",
  "Personalized Practice Quizzes",
] as const;

export function RegisterShowcasePanel() {
  return (
    <aside
      aria-label="Free starter workspace preview"
      className="hidden flex-col justify-between gap-8 border-l border-border bg-muted arch-grid p-8 lg:flex xl:p-10 dark:bg-card/40"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Your Study Workspace
        </span>
        <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
          Free to Start
        </span>
      </div>

      <StaggerGroup className="mx-auto flex w-full max-w-md flex-col gap-5">
        {/* Free Starter Checklist */}
        <StaggerItem>
          <article className="flex flex-col gap-3.5 rounded-xl border border-border bg-card p-5 text-card-foreground">
            <h2 className="font-semibold tracking-tight text-card-foreground">
              Included for Free
            </h2>
            <ul className="flex flex-col gap-2.5">
              {INCLUDED_FEATURES.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                    <Check
                      className="size-3.5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-sm text-card-foreground xl:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </StaggerItem>

        {/* Highlighted Textbook Citation + Sample MCQ Preview Card */}
        <StaggerItem>
          <article className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground">
            <div className="flex flex-col gap-2 rounded-lg border border-border bg-muted p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  Campbell Biology · Chapter 9
                </span>
                <span className="rounded-full border border-highlight/40 bg-highlight/15 px-2 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums">
                  [Lecture 04, p.14]
                </span>
              </div>
              <p className="text-xs leading-relaxed text-foreground xl:text-sm">
                <mark className="rounded-sm bg-highlight/15 px-1 text-highlight">
                  ATP synthase
                </mark>{" "}
                uses a proton gradient to produce ATP.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="font-semibold tracking-tight text-card-foreground">
                What powers ATP synthase?
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-success/30 bg-success/15 px-3 py-2">
                  <span className="text-xs text-foreground xl:text-sm">
                    H+ gradient across the inner mitochondrial membrane
                  </span>
                  <CheckCircle2
                    className="size-4 shrink-0 text-success"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2">
                  <span className="text-sm text-muted-foreground">
                    Na+/K+ pump potential
                  </span>
                </div>
              </div>
            </div>
          </article>
        </StaggerItem>
      </StaggerGroup>

      <ScrollReveal
        delay={0.08}
        className="flex items-center justify-between gap-4 border-t border-border pt-5"
      >
        <span className="text-xs font-medium text-muted-foreground">
          Start Your Smarter Study Journey
        </span>
        <span className="font-mono text-xs font-medium text-primary tabular-nums">
          Answers Linked to Your PDFs
        </span>
      </ScrollReveal>
    </aside>
  );
}
