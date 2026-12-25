import Link from "next/link";

import { PlayCircle, Sparkles, Upload } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UNIVERSITIES } from "@/lib/mock-data";

import { HeroPdfPreview } from "./HeroPdfPreview";

export function HeroSection() {
  return (
    <section className="bg-background px-6 pt-14 pb-20 md:pt-18">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <Badge
          variant="secondary"
          className="h-auto gap-2 border border-border bg-muted px-3.5 py-1.5 text-xs font-medium text-foreground"
        >
          <Sparkles
            className="text-primary"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Your AI Study Companion
        </Badge>

        <h1 className="max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance text-foreground sm:text-5xl md:leading-[1.1]">
          Turn Lecture PDFs Into Exam-Ready Quizzes
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
          Upload your notes, slides, or textbooks. Generate quizzes, ask your AI
          tutor, and get answers linked to exact PDF pages.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Button
            size="lg"
            render={<Link href="/register" />}
            nativeButton={false}
            className="min-h-11 px-5 transition-transform active:scale-[0.98]"
          >
            <Upload
              data-icon="inline-start"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Start for Free
          </Button>
          <Button
            size="lg"
            variant="outline"
            render={<Link href="#how-it-works" />}
            nativeButton={false}
            className="min-h-11 px-5 transition-transform active:scale-[0.98]"
          >
            <PlayCircle
              data-icon="inline-start"
              className="text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            See How It Works
          </Button>
        </div>

        <HeroPdfPreview />

        <div className="flex flex-col items-center gap-3 pt-6">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Built for Smarter Studying
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-muted-foreground">
            {UNIVERSITIES.map((uni) => (
              <span
                key={uni}
                className="text-base font-semibold tracking-tight text-muted-foreground/90"
              >
                {uni}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
