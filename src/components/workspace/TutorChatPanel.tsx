"use client";

import { type KeyboardEvent, useRef, useState } from "react";

import {
  ArrowUp,
  BookOpen,
  CheckCircle2,
  FileText,
  Loader2,
  Paperclip,
  Sparkles,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sendTutorMessageRequest } from "@/lib/services/workspace";
import { cn } from "@/lib/utils";
import type { ChatCitation, ChatMessage } from "@/types/types";

const QUICK_PROMPTS = [
  "Generate 10 MCQs",
  "Summarize Chapter",
  "Create Flashcards",
] as const;

export interface TutorChatPanelProps {
  studySetId: string;
  activeSourcesCount: number;
  messages: ChatMessage[];
  onSendMessage: (prompt: string) => void;
  onCitationClick: (citation: ChatCitation) => void;
  onGenerateFullQuiz: () => void;
  className?: string;
}

export function TutorChatPanel({
  studySetId,
  activeSourcesCount,
  messages,
  onSendMessage,
  onCitationClick,
  onGenerateFullQuiz,
  className,
}: TutorChatPanelProps) {
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [inlineAnswers, setInlineAnswers] = useState<Record<string, string>>(
    {},
  );
  const endRef = useRef<HTMLDivElement>(null);

  async function submitPrompt(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setIsSending(true);
    setDraft("");
    try {
      await sendTutorMessageRequest(studySetId, trimmed);
      onSendMessage(trimmed);
      window.setTimeout(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } finally {
      setIsSending(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void submitPrompt(draft);
    }
  }

  return (
    <section
      aria-label="AI Study Tutor chat"
      className={cn("flex h-full min-w-0 flex-1 flex-col bg-card", className)}
    >
      {/* Chat Stream */}
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 sm:p-6">
        {messages.map((msg) => {
          if (msg.role === "user") {
            return (
              <div
                key={msg.id}
                className="max-w-[85%] self-end rounded-xl border border-border bg-muted px-4 py-3 text-sm text-foreground sm:max-w-[75%]"
              >
                {msg.content}
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Sparkles
                    className="size-3.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-xs font-semibold text-foreground">
                  PrepWise AI Tutor
                </span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  · Based on {activeSourcesCount} active PDF
                  {activeSourcesCount === 1 ? "" : "s"}
                </span>
              </div>

              <div className="max-w-3xl pl-8">
                <p className="text-sm leading-relaxed text-foreground">
                  {msg.content}
                </p>

                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {msg.citations.map((cit) => (
                      <button
                        key={cit.id}
                        type="button"
                        onClick={() => onCitationClick(cit)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-highlight/40 bg-highlight/15 px-2.5 py-0.5 font-mono text-xs font-medium text-highlight tabular-nums transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        <BookOpen
                          className="size-3 shrink-0"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        [{cit.sourceName.replace(/\.pdf$/i, "")}, p.{cit.page}]
                      </button>
                    ))}
                  </div>
                )}

                {/* Embedded Interactive Quick Check Quiz Card */}
                {msg.inlineQuiz && (
                  <div className="mt-4 flex flex-col gap-3.5 rounded-xl border border-border bg-background p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                        <CheckCircle2
                          className="size-4 text-primary"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        Quick Knowledge Check
                      </span>
                      <Badge variant="secondary" className="tabular-nums">
                        Question 1 of 1
                      </Badge>
                    </div>

                    <p className="text-sm font-medium text-foreground">
                      {msg.inlineQuiz.prompt}
                    </p>

                    <div className="flex flex-col gap-2">
                      {(msg.inlineQuiz.options ?? []).map((opt, idx) => {
                        const selected = inlineAnswers[msg.inlineQuiz!.id];
                        const isSelected = selected === opt;
                        const isCorrect = opt === msg.inlineQuiz!.correctAnswer;
                        const revealed = Boolean(selected);

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setInlineAnswers((prev) => ({
                                ...prev,
                                [msg.inlineQuiz!.id]: opt,
                              }))
                            }
                            className={cn(
                              "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors",
                              !revealed &&
                                "border-border bg-card hover:bg-accent",
                              revealed &&
                                isCorrect &&
                                "border-success/50 bg-success/15 text-foreground",
                              revealed &&
                                isSelected &&
                                !isCorrect &&
                                "border-destructive/50 bg-destructive/15 text-foreground",
                              revealed &&
                                !isSelected &&
                                !isCorrect &&
                                "border-border bg-card opacity-70",
                            )}
                          >
                            <span className="flex items-center gap-2.5">
                              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs font-medium text-muted-foreground">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span>{opt}</span>
                            </span>
                            {revealed && isCorrect && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success px-2 py-0.5 text-[11px] font-semibold text-success-foreground">
                                <CheckCircle2
                                  className="size-3"
                                  strokeWidth={1.5}
                                />
                                Correct
                              </span>
                            )}
                            {revealed && isSelected && !isCorrect && (
                              <XCircle
                                className="size-4 shrink-0 text-destructive"
                                strokeWidth={1.5}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {inlineAnswers[msg.inlineQuiz.id] && (
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {msg.inlineQuiz.explanation}
                      </p>
                    )}

                    <div>
                      <Button
                        size="sm"
                        onClick={onGenerateFullQuiz}
                        className="transition-transform active:scale-[0.98]"
                      >
                        Generate Full 10-Q Quiz
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2
              className="size-3.5 animate-spin text-primary"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            Analyzing active PDF sources...
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Sticky Bottom Prompt Dock */}
      <div className="border-t border-border bg-card p-3 sm:p-4">
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void submitPrompt(prompt)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <FileText
                className="size-3 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              {prompt}
            </button>
          ))}
        </div>

        <div className="flex items-end gap-2 rounded-xl border border-border bg-background p-2 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
          <button
            type="button"
            aria-label="Attach PDF"
            onClick={() =>
              toast.info("Use the Upload PDF button in the Sources panel.")
            }
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Paperclip
              className="size-4"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>

          <textarea
            rows={1}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your PDFs... (Shift+Enter for new line)"
            aria-label="Ask AI tutor"
            className="max-h-32 min-h-9 flex-1 resize-none bg-transparent py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />

          <Button
            type="button"
            size="sm"
            disabled={!draft.trim() || isSending}
            onClick={() => void submitPrompt(draft)}
            className="h-9 shrink-0 px-3 transition-transform active:scale-[0.98]"
          >
            Send
            <ArrowUp
              data-icon="inline-end"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </section>
  );
}
