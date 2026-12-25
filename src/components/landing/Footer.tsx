import Link from "next/link";

import { BookOpen } from "lucide-react";

import { ScrollReveal } from "@/components/shared/MotionPrimitives";
import { FOOTER_COLUMNS } from "@/lib/mock-data";

export function Footer() {
  return (
    <footer className="border-t border-border/20 bg-foreground px-6 py-14 text-background dark:border-border dark:bg-background dark:text-foreground">
      <ScrollReveal className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-8 border-b border-background/15 pb-10 md:grid-cols-4 dark:border-border">
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookOpen
                  className="size-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <span className="text-base font-semibold tracking-tight">
                PrepWise
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-background/70 dark:text-muted-foreground">
              From lecture PDFs to exam-ready confidence.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold tracking-wide">
                {col.heading}
              </span>
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-background/70 transition-colors hover:text-background dark:text-muted-foreground dark:hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
          <p className="text-sm text-background/70 tabular-nums dark:text-muted-foreground">
            © 2026 PrepWise. All rights reserved.
          </p>
          <p className="text-sm text-background/70 dark:hidden">
            Warm Paper &amp; Petrol Ink
          </p>
          <p className="hidden text-sm text-muted-foreground dark:block">
            Warm Obsidian &amp; Seafoam
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
