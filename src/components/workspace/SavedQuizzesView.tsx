"use client";

import { Play } from "lucide-react";
import { m } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { panelSwapVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { QuizRecord } from "@/types/types";

export interface SavedQuizzesViewProps {
  quizzes: QuizRecord[];
  onRetakeQuiz: (quizId: string) => void;
  onGoToStudio: () => void;
}

export function SavedQuizzesView({
  quizzes,
  onRetakeQuiz,
  onGoToStudio,
}: SavedQuizzesViewProps) {
  return (
    <m.div
      variants={panelSwapVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 overflow-y-auto bg-background p-4 sm:p-6 lg:p-8"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Saved Quizzes
            </h2>
            <p className="text-sm text-muted-foreground tabular-nums">
              {quizzes.length} practice quiz{quizzes.length === 1 ? "" : "zes"}{" "}
              in this study set.
            </p>
          </div>
          <Button size="sm" onClick={onGoToStudio}>
            New Quiz
          </Button>
        </div>

        {quizzes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-sm font-medium text-foreground">
              No saved quizzes yet.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Generate your first practice quiz in the AI Tutor &amp; Quiz tab.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {quizzes.map((quiz) => {
              const score = quiz.score;
              const isHigh = typeof score === "number" && score >= 80;
              return (
                <article
                  key={quiz.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-card-foreground">
                        {quiz.title}
                      </h3>
                      <Badge variant="secondary" className="text-xs">
                        {quiz.difficulty === "exam-hard"
                          ? "Exam Hard"
                          : "Standard"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                      {quiz.totalQuestions} Questions · Created {quiz.createdAt}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    {typeof score === "number" && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "tabular-nums",
                          isHigh
                            ? "border-success/30 bg-success/15 text-success"
                            : "border-highlight/40 bg-highlight/15 text-highlight",
                        )}
                      >
                        {score}% Score
                      </Badge>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onRetakeQuiz(quiz.id)}
                    >
                      <Play
                        data-icon="inline-start"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      {typeof score === "number" ? "Retake" : "Start"}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </m.div>
  );
}
