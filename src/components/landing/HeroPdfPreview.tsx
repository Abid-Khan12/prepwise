"use client";

import { useState } from "react";
import Link from "next/link";

import { CheckCircle2, FileText, FileUp } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SAMPLE_PDFS, type SamplePdf } from "@/lib/mock-data";
import { floatingCardVariants, panelSwapVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function HeroPdfPreview() {
  const [selectedPdf, setSelectedPdf] = useState<SamplePdf>(SAMPLE_PDFS[0]);

  return (
    <m.div
      variants={floatingCardVariants}
      initial="hidden"
      animate="visible"
      className="mt-8 w-full max-w-3xl rounded-xl border border-border bg-muted p-4 md:p-6"
    >
      <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 text-left md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-primary">
              <FileText
                className="size-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
            <div className="min-w-0">
              <AnimatePresence mode="wait">
                <m.div
                  key={selectedPdf.id}
                  variants={panelSwapVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <p className="truncate text-sm font-semibold text-card-foreground md:text-base">
                    {selectedPdf.fileName}
                  </p>
                  <p className="text-xs text-muted-foreground tabular-nums md:text-sm">
                    {selectedPdf.pages} pages · {selectedPdf.topics} topics
                    found
                  </p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          <Badge
            variant="outline"
            className="gap-1.5 border-success/30 bg-success/15 px-2.5 py-1 text-success tabular-nums"
          >
            <CheckCircle2 strokeWidth={1.5} aria-hidden="true" />
            {selectedPdf.statusLabel}
          </Badge>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-dashed border-border bg-background p-5 md:flex-row md:items-center md:p-6">
          <div className="flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground">
              <FileUp className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground md:text-base">
                Drop Your PDF Here
              </p>
              <p className="text-xs text-muted-foreground tabular-nums md:text-sm">
                Upload notes, slides, or textbooks. Up to 200 pages.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0">
            {SAMPLE_PDFS.map((pdf) => {
              const isActive = pdf.id === selectedPdf.id;
              return (
                <button
                  key={pdf.id}
                  type="button"
                  onClick={() => setSelectedPdf(pdf)}
                  aria-pressed={isActive}
                  className={cn(
                    "min-h-9 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.98]",
                    isActive
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-border bg-card text-card-foreground hover:bg-accent",
                  )}
                >
                  {pdf.label}
                </button>
              );
            })}
            <Button
              size="sm"
              render={<Link href="/register" />}
              nativeButton={false}
              className="min-h-9 px-3.5 transition-transform active:scale-[0.98]"
            >
              Generate Quiz
            </Button>
          </div>
        </div>
      </div>
    </m.div>
  );
}
