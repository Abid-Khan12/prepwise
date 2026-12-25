"use client";

import { useForm } from "@tanstack/react-form-nextjs";
import { Loader2, Play, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { errorFadeVariants } from "@/lib/motion";
import { generateQuizRequest } from "@/lib/services/workspace";
import { cn } from "@/lib/utils";
import {
  type QuizConfigFormValues,
  quizConfigSchema,
} from "@/schema/workspace/quiz-config";
import type { QuizQuestionType, QuizRecord } from "@/types/types";

const QUESTION_TYPE_OPTIONS: readonly {
  value: QuizQuestionType;
  label: string;
}[] = [
  { value: "mcq", label: "Multiple Choice" },
  { value: "tf", label: "True / False" },
  { value: "short", label: "Short Answer" },
];

export interface QuizStudioPanelProps {
  studySetId: string;
  activeSourcesCount: number;
  quizzes: QuizRecord[];
  onGenerateQuiz: (config: QuizConfigFormValues) => void;
  onRetakeQuiz: (quizId: string) => void;
  className?: string;
}

const DEFAULT_CONFIG: QuizConfigFormValues = {
  questionTypes: ["mcq"],
  difficulty: "standard",
  questionCount: 10,
};

export function QuizStudioPanel({
  studySetId,
  activeSourcesCount,
  quizzes,
  onGenerateQuiz,
  onRetakeQuiz,
  className,
}: QuizStudioPanelProps) {
  const form = useForm({
    defaultValues: DEFAULT_CONFIG,
    validators: {
      onSubmit: quizConfigSchema,
    },
    onSubmit: async ({ value }) => {
      const res = await generateQuizRequest(studySetId, value.questionCount);
      if (res.success) {
        onGenerateQuiz(value);
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    },
  });

  return (
    <aside
      aria-label="Quiz studio configuration"
      className={cn(
        "flex h-full flex-col overflow-y-auto border-l border-border bg-background",
        className,
      )}
    >
      <div className="flex flex-col gap-5 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <SlidersHorizontal
              className="size-4 text-primary"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Create a Practice Quiz
          </div>
          <Badge variant="secondary" className="tabular-nums">
            {activeSourcesCount} PDF{activeSourcesCount === 1 ? "" : "s"}
          </Badge>
        </div>

        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
          className="flex flex-col gap-5"
        >
          {/* Question Types */}
          <form.Field name="questionTypes">
            {(field) => {
              const selected = field.state.value;
              const errorMsg = field.state.meta.errors[0];
              const errorText =
                typeof errorMsg === "string"
                  ? errorMsg
                  : errorMsg &&
                      typeof errorMsg === "object" &&
                      "message" in errorMsg &&
                      typeof errorMsg.message === "string"
                    ? errorMsg.message
                    : undefined;

              function toggleType(type: QuizQuestionType) {
                if (selected.includes(type)) {
                  field.handleChange(selected.filter((t) => t !== type));
                } else {
                  field.handleChange([...selected, type]);
                }
              }

              return (
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    Question Type
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUESTION_TYPE_OPTIONS.map((opt) => {
                      const isActive = selected.includes(opt.value);
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => toggleType(opt.value)}
                          aria-pressed={isActive}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                            isActive
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-card text-foreground hover:bg-accent",
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence mode="wait">
                    {errorText && (
                      <m.p
                        key={errorText}
                        role="alert"
                        variants={errorFadeVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="text-xs font-medium text-destructive"
                      >
                        {errorText}
                      </m.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            }}
          </form.Field>

          {/* Difficulty Segmented Switch */}
          <form.Field name="difficulty">
            {(field) => (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-foreground">
                  Difficulty
                </span>
                <div
                  role="group"
                  aria-label="Quiz difficulty"
                  className="grid grid-cols-2 rounded-lg border border-border bg-muted p-1"
                >
                  <button
                    type="button"
                    onClick={() => field.handleChange("standard")}
                    aria-pressed={field.state.value === "standard"}
                    className={cn(
                      "rounded-md py-1.5 text-xs font-medium transition-colors",
                      field.state.value === "standard"
                        ? "border border-border bg-card text-card-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    Standard
                  </button>
                  <button
                    type="button"
                    onClick={() => field.handleChange("exam-hard")}
                    aria-pressed={field.state.value === "exam-hard"}
                    className={cn(
                      "rounded-md py-1.5 text-xs font-medium transition-colors",
                      field.state.value === "exam-hard"
                        ? "border border-border bg-card text-card-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    Exam Hard
                  </button>
                </div>
              </div>
            )}
          </form.Field>

          {/* Question Count Slider */}
          <form.Field name="questionCount">
            {(field) => (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="question-count-slider"
                    className="font-semibold text-foreground"
                  >
                    Question Count
                  </label>
                  <span className="font-mono font-semibold text-primary tabular-nums">
                    {field.state.value} Questions
                  </span>
                </div>
                <input
                  id="question-count-slider"
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={field.state.value}
                  onChange={(event) =>
                    field.handleChange(Number(event.target.value))
                  }
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary"
                />
                <div className="flex justify-between font-mono text-[10px] text-muted-foreground tabular-nums">
                  <span>5</span>
                  <span>15</span>
                  <span>30</span>
                </div>
              </div>
            )}
          </form.Field>

          <form.Subscribe
            selector={(state) => ({ isSubmitting: state.isSubmitting })}
          >
            {({ isSubmitting }) => (
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="min-h-10 w-full transition-transform active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <Loader2
                    data-icon="inline-start"
                    className="animate-spin"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ) : (
                  <Play
                    data-icon="inline-start"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
                {isSubmitting ? "Generating..." : "Generate Practice Quiz"}
              </Button>
            )}
          </form.Subscribe>
        </form>
      </div>

      <Separator />

      {/* Recent Quizzes List */}
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-foreground">
            Recent Quizzes
          </h3>
          <span className="text-[11px] text-muted-foreground tabular-nums">
            {quizzes.length} Saved
          </span>
        </div>

        {quizzes.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
            No quizzes generated yet.
          </p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {quizzes.slice(0, 5).map((quiz) => {
              const score = quiz.score;
              const isHigh = typeof score === "number" && score >= 80;
              return (
                <div
                  key={quiz.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-card-foreground">
                      {quiz.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                      {quiz.createdAt} · {quiz.totalQuestions} Qs
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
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
                        {score}%
                      </Badge>
                    )}
                    <button
                      type="button"
                      onClick={() => onRetakeQuiz(quiz.id)}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      Retake
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
