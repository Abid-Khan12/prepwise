"use client";

import { useState } from "react";

import { FileText, MessageSquareQuote, Zap } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

import {
  DIFFICULTY_MODES,
  QUIZ_TYPE_OPTIONS,
  type QuizTypeOption,
} from "@/lib/mock-data";
import {
  EASE_EDITORIAL,
  fadeUpVariants,
  panelSwapVariants,
  pillHighlightTransition,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const RING_RADIUS = 32;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const MASTERY_PERCENT = 84;
const TARGET_OFFSET = RING_CIRCUMFERENCE * (1 - MASTERY_PERCENT / 100);

export function BentoFeatures() {
  const [selectedQuizType, setSelectedQuizType] = useState<QuizTypeOption>(
    QUIZ_TYPE_OPTIONS[0],
  );
  const [difficultyIndex, setDifficultyIndex] = useState(1);
  const activeDifficulty = DIFFICULTY_MODES[difficultyIndex];

  return (
    <section
      id="features"
      className="border-t border-border bg-background px-6 py-20"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <m.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mx-auto flex max-w-2xl flex-col gap-3 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
            Everything You Need to Prepare
          </h2>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Understand concepts, practice questions, and track your progress in
            one place.
          </p>
        </m.div>

        <m.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {/* Card 1: PDF to Quiz (2 cols) */}
          <m.article
            variants={staggerItemVariants}
            className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 lg:col-span-2"
          >
            <header className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                  PDF to Quiz
                </h3>
                <Zap
                  className="size-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                Turn your lecture notes into practice questions in seconds.
              </p>
            </header>

            <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted p-4">
              <div
                role="group"
                aria-label="Quiz question type"
                className="flex flex-wrap items-center gap-2"
              >
                {QUIZ_TYPE_OPTIONS.map((option) => {
                  const isActive = option.id === selectedQuizType.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedQuizType(option)}
                      aria-pressed={isActive}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.98]",
                        isActive
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-border bg-card text-card-foreground hover:bg-accent",
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <div className="min-h-13 rounded-lg border border-border bg-card p-3.5">
                <AnimatePresence mode="wait">
                  <m.div
                    key={selectedQuizType.id}
                    variants={panelSwapVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="flex items-center justify-between gap-4"
                  >
                    <p className="text-sm text-card-foreground">
                      {selectedQuizType.question}
                    </p>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                      {selectedQuizType.progress}
                    </span>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </m.article>

          {/* Card 2: AI Study Tutor (1 col, 2 rows) */}
          <m.article
            variants={staggerItemVariants}
            className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 lg:row-span-2"
          >
            <header className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                  AI Study Tutor
                </h3>
                <MessageSquareQuote
                  className="size-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ask questions and get clear answers linked to your PDFs.
              </p>
            </header>

            <div className="flex flex-1 flex-col justify-end gap-3">
              <div className="max-w-[90%] self-end rounded-lg border border-border bg-muted p-3.5">
                <p className="text-sm text-foreground">
                  Why doesn&apos;t an action potential travel backward?
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  Inactive Na+ channels create a refractory period, preventing
                  backward movement.
                </p>
                <div className="flex items-center gap-2">
                  <m.span
                    initial={{ opacity: 0.5, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: 0.45,
                      delay: 0.25,
                      ease: EASE_EDITORIAL,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums"
                  >
                    <FileText
                      className="size-3 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    [Lecture 3, p.14]
                  </m.span>
                </div>
              </div>
            </div>
          </m.article>

          {/* Card 3: Weak-Spot Analytics */}
          <m.article
            variants={staggerItemVariants}
            className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-6"
          >
            <header className="flex flex-col gap-1.5">
              <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                Track Weak Topics
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                See your progress and focus on topics needing more practice.
              </p>
            </header>

            <div className="flex items-center gap-5 pt-2">
              <div className="relative flex size-20 shrink-0 items-center justify-center">
                <svg
                  className="size-20 -rotate-90"
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                >
                  <circle
                    cx="40"
                    cy="40"
                    r={RING_RADIUS}
                    fill="none"
                    className="stroke-border"
                    strokeWidth="6"
                  />
                  <m.circle
                    cx="40"
                    cy="40"
                    r={RING_RADIUS}
                    fill="none"
                    className="stroke-success"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                    whileInView={{ strokeDashoffset: TARGET_OFFSET }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{
                      duration: 0.9,
                      delay: 0.15,
                      ease: EASE_EDITORIAL,
                    }}
                  />
                </svg>
                <span className="absolute text-base font-semibold text-success tabular-nums">
                  {MASTERY_PERCENT}%
                </span>
              </div>

              <div className="flex flex-col gap-1.5 text-xs font-medium">
                <span className="text-card-foreground tabular-nums">
                  {MASTERY_PERCENT}% Mastery
                </span>
                <span className="text-success">
                  Synaptic Plasticity · Strong
                </span>
                <span className="text-destructive">
                  Nernst Equation · Review
                </span>
              </div>
            </div>
          </m.article>

          {/* Card 4: Choose Your Difficulty */}
          <m.article
            variants={staggerItemVariants}
            className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-6"
          >
            <header className="flex flex-col gap-1.5">
              <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                Choose Your Difficulty
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Practice at your level, from basic recall to exam challenges.
              </p>
            </header>

            <div className="flex flex-col gap-3">
              <div
                role="group"
                aria-label="Exam difficulty mode"
                className="relative grid grid-cols-3 rounded-lg border border-border bg-muted p-1"
              >
                <m.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-md border border-border bg-card"
                  animate={{ x: `${difficultyIndex * 100}%` }}
                  transition={pillHighlightTransition}
                />
                {DIFFICULTY_MODES.map((mode, idx) => {
                  const isActive = idx === difficultyIndex;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setDifficultyIndex(idx)}
                      aria-pressed={isActive}
                      className={cn(
                        "relative z-10 min-h-8 rounded-md px-2 py-1 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        isActive
                          ? "text-card-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
              <AnimatePresence mode="wait">
                <m.p
                  key={activeDifficulty.id}
                  variants={panelSwapVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="text-sm text-muted-foreground"
                >
                  {activeDifficulty.caption}
                </m.p>
              </AnimatePresence>
            </div>
          </m.article>

          {/* Card 5: Verified Answers (3 cols) */}
          <m.article
            variants={staggerItemVariants}
            className="grid grid-cols-1 items-center gap-6 rounded-xl border border-border bg-card p-6 md:grid-cols-2 lg:col-span-3"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                Verified Answers
              </h3>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
                Check every AI answer against your uploaded study material.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5 rounded-lg border border-success/25 bg-success/15 p-3.5">
                <span className="text-xs font-semibold text-success">
                  Correct Answer · B
                </span>
                <p className="text-sm leading-relaxed text-foreground">
                  GABAergic interneurons hyperpolarize the postsynaptic
                  membrane.
                </p>
              </div>
              <div className="flex flex-col gap-1.5 rounded-lg border border-highlight/30 bg-highlight/15 p-3.5">
                <span className="font-mono text-xs font-medium text-highlight tabular-nums">
                  [Lecture 3, p.19]
                </span>
                <p className="text-sm leading-relaxed text-foreground">
                  GABA opens Cl- channels, moving Vm toward -70 mV.
                </p>
              </div>
            </div>
          </m.article>
        </m.div>
      </div>
    </section>
  );
}
