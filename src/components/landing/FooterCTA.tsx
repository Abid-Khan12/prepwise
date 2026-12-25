import Link from "next/link";

import { ScrollReveal } from "@/components/shared/MotionPrimitives";
import { Button } from "@/components/ui/button";

export function FooterCTA() {
  return (
    <section className="bg-background px-6 py-16">
      <ScrollReveal className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-primary p-10 text-primary-foreground md:flex-row md:items-center md:p-14 dark:border dark:border-border dark:bg-card dark:text-card-foreground">
          <div className="flex max-w-xl flex-col gap-2 text-left">
            <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">
              Prepare Better for Your Next Exam
            </h2>
            <p className="text-base leading-relaxed text-primary-foreground/90 dark:text-muted-foreground">
              Upload your notes and turn them into focused practice with
              PrepWise.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
            <Button
              size="lg"
              render={<Link href="/register" />}
              nativeButton={false}
              className="min-h-11 bg-background px-6 text-foreground transition-transform hover:bg-accent active:scale-[0.98] dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90"
            >
              Start Preparing for Free
            </Button>
            <span className="text-xs text-primary-foreground/80 dark:text-muted-foreground">
              No credit card required.
            </span>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
