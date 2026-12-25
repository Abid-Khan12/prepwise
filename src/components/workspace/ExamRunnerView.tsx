"use client";

import { useState } from "react";

import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { m } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { panelSwapVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ChatCitation, QuizRecord } from "@/types/types";

export interface ExamRunnerViewProps {
  quiz: QuizRecord | undefined;
  onSubmitAttempt: (quizId: string, score: number) => void;
  onCitationClick: (citation: ChatCitation) => void;
  onBackToTutor: () => void;
}

export function ExamRunnerView({
  quiz,
  onSubmitAttempt,
  onCitationClick,
  onBackToTutor,
}: ExamRunnerViewProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!quiz) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-lg font-semibold text-foreground">
          No quiz selected yet
        </p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Generate a practice quiz from the AI Tutor &amp; Quiz studio to start
          an exam session.
        </p>
        <Button onClick={onBackToTutor}>
          <ArrowLeft
            data-icon="inline-start"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Back to AI Tutor
        </Button>
      </div>
    );
  }

  const total = quiz.questions.length;
  const answeredCount = Object.keys(answers).filter(
    (k) => answers[k]?.trim().length > 0,
  ).length;
  const progressPercent =
    total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  const correctCount = quiz.questions.reduce((acc, q) => {
    const userVal = (answers[q.id] ?? "").trim().toLowerCase();
    if (q.type === "short") {
      return acc + (userVal.length >= 6 ? 1 : 0);
    }
    return acc + (userVal === q.correctAnswer.trim().toLowerCase() ? 1 : 0);
  }, 0);

  const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  function handleSubmit() {
    setSubmitted(true);
    onSubmitAttempt(quiz!.id, scorePercent);
  }

  function handleRetake() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <m.div
      variants={panelSwapVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 overflow-y-auto bg-background p-4 sm:p-6 lg:p-8"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        {/* Quiz Header */}
        <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-card-foreground">
                {quiz.title}
              </h2>
              <p className="text-xs text-muted-foreground tabular-nums">
                {answeredCount} of {total} answered ·{" "}
                {quiz.difficulty === "exam-hard" ? "Exam Hard" : "Standard"}
              </p>
            </div>
            <Badge
              variant="outline"
              className="border-primary/25 bg-primary/10 text-primary tabular-nums"
            >
              {progressPercent}% Complete
            </Badge>
          </div>
          <Progress value={progressPercent} />
        </div>

        {/* Graded Summary Banner */}
        {submitted && (
          <div
            className={cn(
              "flex flex-col items-start justify-between gap-4 rounded-xl border p-5 sm:flex-row sm:items-center",
              scorePercent >= 70
                ? "border-success/40 bg-success/15"
                : "border-destructive/40 bg-destructive/15",
            )}
          >
            <div>
              <p
                className={cn(
                  "text-xl font-bold tabular-nums",
                  scorePercent >= 70 ? "text-success" : "text-destructive",
                )}
              >
                {scorePercent}% Mastery ({correctCount}/{total})
              </p>
              <p className="text-sm text-foreground">
                {scorePercent >= 70
                  ? "Strong work! Your dashboard mastery has been updated."
                  : "Review the explanations and cited pages below, then retake."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleRetake}>
                <RotateCcw
                  data-icon="inline-start"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Retake
              </Button>
              <Button size="sm" onClick={onBackToTutor}>
                Back to AI Tutor
              </Button>
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="flex flex-col gap-4">
          {quiz.questions.map((q, qIdx) => {
            const userVal = answers[q.id] ?? "";
            const isCorrect =
              q.type === "short"
                ? userVal.trim().length >= 6
                : userVal.trim().toLowerCase() ===
                  q.correctAnswer.trim().toLowerCase();

            return (
              <article
                key={q.id}
                className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-card-foreground sm:text-base">
                    <span className="mr-2 font-mono text-xs text-muted-foreground tabular-nums">
                      Q{qIdx + 1}.
                    </span>
                    {q.prompt}
                  </p>
                  {submitted &&
                    (isCorrect ? (
                      <Badge
                        variant="outline"
                        className="border-success/30 bg-success/15 text-success"
                      >
                        <CheckCircle2 strokeWidth={1.5} aria-hidden="true" />
                        Correct
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="border-destructive/30 bg-destructive/15 text-destructive"
                      >
                        <XCircle strokeWidth={1.5} aria-hidden="true" />
                        Review
                      </Badge>
                    ))}
                </div>

                {q.type === "short" ? (
                  <textarea
                    rows={3}
                    disabled={submitted}
                    value={userVal}
                    onChange={(event) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: event.target.value,
                      }))
                    }
                    placeholder="Write a concise answer citing your lecture notes..."
                    className="w-full rounded-lg border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none disabled:opacity-70"
                  />
                ) : (
                  <div className="flex flex-col gap-2">
                    {(q.options ?? []).map((opt, idx) => {
                      const isSelected = userVal === opt;
                      const isOptionCorrect = opt === q.correctAnswer;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                          }
                          className={cn(
                            "flex w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors",
                            !submitted &&
                              (isSelected
                                ? "border-primary bg-primary/10 text-foreground"
                                : "border-border bg-background hover:bg-accent"),
                            submitted &&
                              isOptionCorrect &&
                              "border-success/50 bg-success/15 text-foreground",
                            submitted &&
                              isSelected &&
                              !isOptionCorrect &&
                              "border-destructive/50 bg-destructive/15 text-foreground",
                          )}
                        >
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs font-medium text-muted-foreground">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {submitted && (
                  <div className="flex flex-col gap-2 rounded-lg border border-border bg-muted/60 p-3.5">
                    <p className="text-xs leading-relaxed text-foreground">
                      <span className="font-semibold">Explanation: </span>
                      {q.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={() => onCitationClick(q.citation)}
                      className="inline-flex w-fit items-center gap-1.5 rounded-full border border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums"
                    >
                      <BookOpen
                        className="size-3"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      [{q.citation.sourceName.replace(/\.pdf$/i, "")}, p.
                      {q.citation.page}]
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Submit Footer */}
        {!submitted && (
          <div className="flex justify-end gap-3 pb-6">
            <Button variant="outline" onClick={onBackToTutor}>
              Cancel
            </Button>
            <Button
              size="lg"
              onClick={handleSubmit}
              className="transition-transform active:scale-[0.98]"
            >
              Submit &amp; Grade Quiz
            </Button>
          </div>
        )}
      </div>
    </m.div>
  );
}
