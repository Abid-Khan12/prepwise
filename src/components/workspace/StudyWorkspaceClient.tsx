"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ArrowLeft, FileText, PanelLeftOpen, Share2 } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { toast } from "sonner";

import { useAppStore } from "@/components/providers/AppStoreProvider";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExamRunnerView } from "@/components/workspace/ExamRunnerView";
import { QuizStudioPanel } from "@/components/workspace/QuizStudioPanel";
import { SavedQuizzesView } from "@/components/workspace/SavedQuizzesView";
import { SourcesPanel } from "@/components/workspace/SourcesPanel";
import { TutorChatPanel } from "@/components/workspace/TutorChatPanel";
import { cn } from "@/lib/utils";
import type { QuizConfigFormValues } from "@/schema/workspace/quiz-config";
import type { ChatCitation } from "@/types/types";

type WorkspaceMode = "tutor" | "exam" | "saved";
type MobilePane = "sources" | "chat" | "quiz";

export interface StudyWorkspaceClientProps {
  studySetId: string;
}

export function StudyWorkspaceClient({
  studySetId,
}: StudyWorkspaceClientProps) {
  const searchParams = useSearchParams();
  const {
    studySets,
    renameStudySet,
    addPdfSource,
    togglePdfSource,
    sendTutorMessage,
    generatePracticeQuiz,
    submitQuizAttempt,
  } = useAppStore();

  const studySet = studySets.find((s) => s.id === studySetId);

  const [mode, setMode] = useState<WorkspaceMode>(() =>
    searchParams.get("mode") === "exam" ? "exam" : "tutor",
  );
  const [mobilePane, setMobilePane] = useState<MobilePane>("chat");
  const [sourcesCollapsed, setSourcesCollapsed] = useState(false);
  const [highlightedSourceId, setHighlightedSourceId] = useState<string | null>(
    null,
  );
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");

  if (!studySet) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
        <h1 className="text-2xl font-bold tracking-tight">
          Study set not found
        </h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          This study set may have been deleted or doesn&apos;t exist in your
          workspace.
        </p>
        <Button
          render={<Link href="/dashboard/study-sets" />}
          nativeButton={false}
        >
          <ArrowLeft
            data-icon="inline-start"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          Back to Study Sets
        </Button>
      </div>
    );
  }

  const activeSourcesCount = studySet.sources.filter(
    (s) => s.activeInContext,
  ).length;
  const activeQuiz =
    studySet.quizzes.find((q) => q.id === activeQuizId) ?? studySet.quizzes[0];

  function startTitleEdit() {
    setTitleDraft(studySet!.title);
    setIsEditingTitle(true);
  }

  function saveTitleEdit() {
    const trimmed = titleDraft.trim();
    setIsEditingTitle(false);
    if (trimmed && trimmed !== studySet!.title) {
      renameStudySet(studySet!.id, trimmed);
      toast.success(`Renamed to "${trimmed}".`);
    }
  }

  function handleShare() {
    if (typeof window !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(window.location.href);
    }
    toast.success("Study set link copied");
  }

  function handleCitationClick(citation: ChatCitation) {
    setHighlightedSourceId(citation.sourceId);
    setSourcesCollapsed(false);
    setMode("tutor");
    setMobilePane("sources");
    toast.info(`Citation: ${citation.sourceName}, p.${citation.page}`);
    window.setTimeout(() => {
      const el = document.getElementById(`source-${citation.sourceId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);
    window.setTimeout(() => {
      setHighlightedSourceId(null);
    }, 3000);
  }

  function handleGenerateQuiz(config: QuizConfigFormValues) {
    const created = generatePracticeQuiz({
      studySetId: studySet!.id,
      difficulty: config.difficulty,
      questionCount: config.questionCount,
      questionType: config.questionTypes[0] ?? "mcq",
    });
    if (created) {
      setActiveQuizId(created.id);
      setMode("exam");
    }
  }

  function handleQuickFullQuiz() {
    const created = generatePracticeQuiz({
      studySetId: studySet!.id,
      difficulty: "standard",
      questionCount: 10,
      questionType: "mcq",
    });
    if (created) {
      setActiveQuizId(created.id);
      toast.success("Generated a 10-question practice quiz.");
      setMode("exam");
    }
  }

  function handleRetakeQuiz(quizId: string) {
    setActiveQuizId(quizId);
    setMode("exam");
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      {/* Workspace Header (56px) */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/dashboard/study-sets"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <ArrowLeft
              className="size-3.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Study Sets</span>
          </Link>

          <span className="h-4 w-px shrink-0 bg-border" aria-hidden="true" />

          {isEditingTitle ? (
            <input
              autoFocus
              value={titleDraft}
              onChange={(event) => setTitleDraft(event.target.value)}
              onBlur={saveTitleEdit}
              onKeyDown={(event) => {
                if (event.key === "Enter") saveTitleEdit();
                if (event.key === "Escape") setIsEditingTitle(false);
              }}
              aria-label="Edit study set title"
              className="h-8 min-w-0 rounded-md border border-ring bg-background px-2 text-sm font-semibold text-foreground focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={startTitleEdit}
              title="Click to rename"
              className="truncate rounded-md px-1.5 py-0.5 text-sm font-semibold tracking-tight text-foreground hover:bg-accent sm:text-base"
            >
              {studySet.courseCode}: {studySet.title}
            </button>
          )}

          <Badge
            variant="secondary"
            className="hidden shrink-0 gap-1 tabular-nums md:inline-flex"
          >
            <FileText className="size-3" strokeWidth={1.5} aria-hidden="true" />
            {studySet.sources.length} PDF
            {studySet.sources.length === 1 ? "" : "s"} Indexed
          </Badge>
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="tablist"
            aria-label="Workspace mode"
            className="hidden items-center gap-1 rounded-lg border border-border bg-muted p-0.5 md:flex"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "tutor"}
              onClick={() => setMode("tutor")}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                mode === "tutor"
                  ? "border border-border bg-card text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              AI Tutor &amp; Quiz
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "exam"}
              onClick={() => setMode("exam")}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                mode === "exam"
                  ? "border border-border bg-card text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Take Exam
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "saved"}
              onClick={() => setMode("saved")}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                mode === "saved"
                  ? "border border-border bg-card text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Saved Quizzes
            </button>
          </div>

          <ThemeToggle className="size-8" />

          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="hidden h-8 gap-1.5 sm:inline-flex"
          >
            <Share2 strokeWidth={1.5} aria-hidden="true" />
            Share
          </Button>
        </div>
      </header>

      {/* Mobile Sub-Navigation (< 768px mode switcher + < 1024px pane tabs) */}
      <div className="flex items-center justify-between gap-2 border-b border-border bg-background px-3 py-2 lg:hidden">
        {mode === "tutor" ? (
          <div className="grid w-full grid-cols-3 gap-1 rounded-lg bg-muted p-1">
            <button
              type="button"
              onClick={() => setMobilePane("sources")}
              className={cn(
                "rounded-md py-1.5 text-xs font-medium transition-colors",
                mobilePane === "sources"
                  ? "bg-card text-foreground"
                  : "text-muted-foreground",
              )}
            >
              Sources
            </button>
            <button
              type="button"
              onClick={() => setMobilePane("chat")}
              className={cn(
                "rounded-md py-1.5 text-xs font-medium transition-colors",
                mobilePane === "chat"
                  ? "bg-card text-foreground"
                  : "text-muted-foreground",
              )}
            >
              AI Chat
            </button>
            <button
              type="button"
              onClick={() => setMobilePane("quiz")}
              className={cn(
                "rounded-md py-1.5 text-xs font-medium transition-colors",
                mobilePane === "quiz"
                  ? "bg-card text-foreground"
                  : "text-muted-foreground",
              )}
            >
              Quiz Studio
            </button>
          </div>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMode("tutor")}
            className="h-8 text-xs"
          >
            <ArrowLeft
              data-icon="inline-start"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Back to AI Tutor &amp; Quiz
          </Button>
        )}
      </div>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {mode === "tutor" && (
          <div key="tutor-mode" className="flex min-h-0 flex-1 overflow-hidden">
            {/* Collapsed Left Expand Trigger (Desktop) */}
            {sourcesCollapsed && (
              <div className="hidden border-r border-border bg-background p-2 lg:flex">
                <button
                  type="button"
                  onClick={() => setSourcesCollapsed(false)}
                  aria-label="Expand sources panel"
                  className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <PanelLeftOpen
                    className="size-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}

            {/* Left Panel: Sources */}
            <SourcesPanel
              sources={studySet.sources}
              highlightedSourceId={highlightedSourceId}
              onToggleSource={(sourceId) =>
                togglePdfSource(studySet.id, sourceId)
              }
              onUploadSource={(name, pages) =>
                addPdfSource({ studySetId: studySet.id, name, pages })
              }
              onCollapse={() => setSourcesCollapsed(true)}
              className={cn(
                "w-full lg:w-65 lg:shrink-0",
                sourcesCollapsed ? "hidden" : "hidden lg:flex",
                mobilePane === "sources" && "flex lg:flex",
              )}
            />

            {/* Center Panel: AI Tutor Chat */}
            <TutorChatPanel
              studySetId={studySet.id}
              activeSourcesCount={activeSourcesCount}
              messages={studySet.messages}
              onSendMessage={(prompt) => sendTutorMessage(studySet.id, prompt)}
              onCitationClick={handleCitationClick}
              onGenerateFullQuiz={handleQuickFullQuiz}
              className={cn(mobilePane === "chat" ? "flex" : "hidden lg:flex")}
            />

            {/* Right Panel: Quiz Studio */}
            <QuizStudioPanel
              studySetId={studySet.id}
              activeSourcesCount={activeSourcesCount}
              quizzes={studySet.quizzes}
              onGenerateQuiz={handleGenerateQuiz}
              onRetakeQuiz={handleRetakeQuiz}
              className={cn(
                "w-full lg:w-82.5 lg:shrink-0",
                mobilePane === "quiz" ? "flex" : "hidden lg:flex",
              )}
            />
          </div>
        )}

        {mode === "exam" && (
          <ExamRunnerView
            key={activeQuiz?.id ?? "exam-empty"}
            quiz={activeQuiz}
            onSubmitAttempt={(quizId, score) => {
              submitQuizAttempt({
                studySetId: studySet.id,
                quizId,
                score,
              });
              toast.success(`Quiz graded: ${score}% mastery saved!`);
            }}
            onCitationClick={handleCitationClick}
            onBackToTutor={() => setMode("tutor")}
          />
        )}

        {mode === "saved" && (
          <SavedQuizzesView
            key="saved-quizzes"
            quizzes={studySet.quizzes}
            onRetakeQuiz={handleRetakeQuiz}
            onGoToStudio={() => {
              setMode("tutor");
              setMobilePane("quiz");
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
