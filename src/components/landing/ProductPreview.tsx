"use client";

import { useState } from "react";

import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  PREVIEW_QUIZ_OPTIONS,
  READINESS_TOPICS,
  WORKSPACE_TABS,
} from "@/lib/mock-data";
import {
  EASE_EDITORIAL,
  fadeUpVariants,
  panelSwapVariants,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type WorkspaceTabId = "quiz" | "tutor" | "analytics";

export function ProductPreview() {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>("quiz");
  const [selectedOption, setSelectedOption] = useState<string>("b");

  function handleTabChange(nextValue: unknown) {
    if (
      nextValue === "quiz" ||
      nextValue === "tutor" ||
      nextValue === "analytics"
    ) {
      setActiveTab(nextValue);
    }
  }

  return (
    <section
      id="inside-product"
      className="border-t border-border bg-muted px-6 py-20 dark:bg-card/40"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8">
        <m.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mx-auto flex max-w-2xl flex-col gap-3 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl">
            Your Study Tools in One Place
          </h2>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            Read PDFs, generate quizzes, ask questions, and track progress.
          </p>
        </m.div>

        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className="flex w-full flex-col items-center gap-8"
        >
          <TabsList
            aria-label="Workspace modes"
            className="h-auto flex-wrap gap-1 rounded-lg border border-border bg-card p-1 group-data-horizontal/tabs:h-auto"
          >
            {WORKSPACE_TABS.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="min-h-9 rounded-md px-4 py-2 text-sm font-medium text-muted-foreground data-active:bg-primary data-active:text-primary-foreground data-active:shadow-none hover:data-active:text-primary-foreground! dark:data-active:border-transparent dark:data-active:bg-primary dark:data-active:text-primary-foreground"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <m.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="w-full overflow-hidden rounded-xl border border-border bg-card"
          >
            {/* Browser Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-border" />
              </div>

              <div className="rounded-md border border-border bg-muted px-3 py-1">
                <span className="font-mono text-xs text-muted-foreground">
                  app.prepwise.app/course/bio-304
                </span>
              </div>

              <span className="rounded-full bg-highlight/15 px-2.5 py-0.5 text-xs font-medium text-highlight tabular-nums">
                12-Day Study Streak
              </span>
            </div>

            {/* Split-Screen Workspace */}
            <div className="grid min-h-100 grid-cols-1 lg:grid-cols-12">
              {/* Left Pane: Source PDF Viewer */}
              <div className="flex flex-col gap-4 border-b border-border bg-background p-6 lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">
                    Lecture 03: Membrane Potential
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                    14 of 42
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 rounded-lg border border-border bg-card p-5">
                  <p className="text-sm font-semibold text-card-foreground md:text-base">
                    3.2 Goldman-Hodgkin-Katz Equation
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Resting membrane potential depends on ion concentration and
                    membrane permeability.
                  </p>
                  <div className="rounded-lg border border-highlight/40 bg-highlight/15 p-3">
                    <p className="text-sm leading-relaxed text-foreground">
                      At rest, P_K is roughly 25 times greater than P_Na.
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    When Na+ channels open, the membrane potential moves toward
                    E_Na.
                  </p>
                </div>
              </div>

              {/* Right Pane: Animated Tab Panels */}
              <div className="bg-card p-6 lg:col-span-7">
                <AnimatePresence mode="wait">
                  {activeTab === "quiz" && (
                    <m.div
                      key="quiz"
                      role="tabpanel"
                      aria-label="Quiz Generator"
                      variants={panelSwapVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="flex flex-col gap-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-primary tabular-nums">
                          Question 2 of 10 · Midterm
                        </span>
                        <span className="rounded-full border border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums">
                          [Lecture 3, p.14]
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                        What happens when extracellular K+ doubles?
                      </h3>

                      <div className="flex flex-col gap-2.5">
                        {PREVIEW_QUIZ_OPTIONS.map((option) => {
                          const isSelected = selectedOption === option.id;
                          const isVerified = isSelected && option.isCorrect;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setSelectedOption(option.id)}
                              aria-pressed={isSelected}
                              className={cn(
                                "flex min-h-12 w-full items-center justify-between gap-3 rounded-lg border p-3.5 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                                isVerified
                                  ? "border-success/50 bg-success/15"
                                  : isSelected
                                    ? "border-destructive/50 bg-destructive/15"
                                    : "border-border bg-background hover:bg-accent",
                              )}
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  className={cn(
                                    "font-mono text-xs font-medium",
                                    isVerified
                                      ? "text-success"
                                      : isSelected
                                        ? "text-destructive"
                                        : "text-muted-foreground",
                                  )}
                                >
                                  {option.key}
                                </span>
                                <span className="text-sm text-foreground">
                                  {option.text}
                                </span>
                              </div>
                              {isVerified && (
                                <CheckCircle2
                                  className="size-4 shrink-0 text-success"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </m.div>
                  )}

                  {activeTab === "tutor" && (
                    <m.div
                      key="tutor"
                      role="tabpanel"
                      aria-label="AI Tutor"
                      variants={panelSwapVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base font-semibold text-card-foreground">
                          Your AI Study Tutor
                        </span>
                        <span className="text-xs font-medium text-muted-foreground tabular-nums">
                          Based on 3 PDFs
                        </span>
                      </div>

                      <div className="max-w-[85%] self-end rounded-lg border border-border bg-muted p-3.5">
                        <p className="text-sm text-foreground">
                          Why does P_K dominate at rest?
                        </p>
                      </div>

                      <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4">
                        <p className="text-sm leading-relaxed text-foreground">
                          K+ leak channels are more active at rest. This makes
                          P_K much higher than P_Na, pulling the membrane
                          potential toward E_K.
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums">
                            [Lecture 3, p.14]
                          </span>
                          <span className="rounded-full border border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums">
                            [Lab Guide, p.4]
                          </span>
                        </div>
                      </div>
                    </m.div>
                  )}

                  {activeTab === "analytics" && (
                    <m.div
                      key="analytics"
                      role="tabpanel"
                      aria-label="Exam Readiness"
                      variants={panelSwapVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="flex flex-col gap-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base font-semibold text-card-foreground">
                          BIO-304 Exam Readiness
                        </span>
                        <span className="text-base font-semibold text-success tabular-nums">
                          84% Ready
                        </span>
                      </div>

                      <div className="flex flex-col gap-4">
                        {READINESS_TOPICS.map((topic) => (
                          <div key={topic.id} className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between text-xs font-medium">
                              <span className="text-card-foreground">
                                {topic.name}
                              </span>
                              <span
                                className={cn(
                                  "tabular-nums",
                                  topic.tone === "success" && "text-success",
                                  topic.tone === "primary" && "text-primary",
                                  topic.tone === "destructive" &&
                                    "text-destructive",
                                )}
                              >
                                {topic.label}
                              </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                              <m.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: topic.percent / 100 }}
                                transition={{
                                  duration: 0.6,
                                  ease: EASE_EDITORIAL,
                                }}
                                style={{ originX: 0 }}
                                className={cn(
                                  "h-full w-full rounded-full",
                                  topic.tone === "success" && "bg-success",
                                  topic.tone === "primary" && "bg-primary",
                                  topic.tone === "destructive" &&
                                    "bg-destructive",
                                )}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </m.div>
        </Tabs>
      </div>
    </section>
  );
}
