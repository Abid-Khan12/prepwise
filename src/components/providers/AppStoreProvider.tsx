"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  DEFAULT_DEMO_USER,
  INITIAL_MASTERY_HISTORY,
  INITIAL_STUDY_SETS,
  INITIAL_WEAK_TOPICS,
} from "@/lib/mock-data";
import type {
  ChatCitation,
  ChatMessage,
  MasteryPoint,
  PdfSource,
  QuizDifficulty,
  QuizQuestion,
  QuizQuestionType,
  QuizRecord,
  StudySet,
  UserProfile,
  WeakTopic,
} from "@/types/types";

const STORAGE_KEY = "prepwise_demo_state_v1";

interface PersistedState {
  user: UserProfile;
  isAuthenticated: boolean;
  studySets: StudySet[];
  weakTopics: WeakTopic[];
  masteryHistory: MasteryPoint[];
}

const INITIAL_STATE: PersistedState = {
  user: DEFAULT_DEMO_USER,
  isAuthenticated: false,
  studySets: INITIAL_STUDY_SETS,
  weakTopics: INITIAL_WEAK_TOPICS,
  masteryHistory: INITIAL_MASTERY_HISTORY,
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export interface RegisterDemoInput {
  name: string;
  email: string;
  major: string;
}

export interface CreateStudySetInput {
  title: string;
  courseCode: string;
  subject: string;
}

export interface AddPdfSourceInput {
  studySetId: string;
  name: string;
  pages?: number;
  snippetPreview?: string;
}

export interface GenerateQuizInput {
  studySetId: string;
  title?: string;
  difficulty: QuizDifficulty;
  questionCount?: number;
  questionType?: QuizQuestionType;
}

export interface SubmitQuizAttemptInput {
  studySetId: string;
  quizId: string;
  score: number;
}

export interface AppStoreContextValue {
  user: UserProfile;
  isAuthenticated: boolean;
  studySets: StudySet[];
  weakTopics: WeakTopic[];
  masteryHistory: MasteryPoint[];
  loginDemoUser: (email?: string) => void;
  registerDemoUser: (input: RegisterDemoInput) => void;
  logoutDemoUser: () => void;
  resetDemoData: () => void;
  createStudySet: (input: CreateStudySetInput) => StudySet;
  renameStudySet: (studySetId: string, newTitle: string) => void;
  deleteStudySet: (studySetId: string) => void;
  addPdfSource: (input: AddPdfSourceInput) => void;
  togglePdfSource: (studySetId: string, sourceId: string) => void;
  sendTutorMessage: (studySetId: string, prompt: string) => void;
  generatePracticeQuiz: (input: GenerateQuizInput) => QuizRecord | undefined;
  submitQuizAttempt: (input: SubmitQuizAttemptInput) => void;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export interface AppStoreProviderProps {
  children: ReactNode;
}

export function AppStoreProvider({ children }: AppStoreProviderProps) {
  const [state, setState] = useState<PersistedState>(INITIAL_STATE);
  const [hasHydrated, setHasHydrated] = useState(false);

  // Hydrate from localStorage on client mount only (prevents SSR mismatch)
  useEffect(() => {
    const timerId = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          if (parsed && Array.isArray(parsed.studySets) && parsed.user) {
            setState({
              user: parsed.user,
              isAuthenticated: Boolean(parsed.isAuthenticated),
              studySets: parsed.studySets,
              weakTopics: Array.isArray(parsed.weakTopics)
                ? parsed.weakTopics
                : INITIAL_WEAK_TOPICS,
              masteryHistory: Array.isArray(parsed.masteryHistory)
                ? parsed.masteryHistory
                : INITIAL_MASTERY_HISTORY,
            });
          }
        }
      } catch {
        // Ignore invalid localStorage payloads and fall back to seed state.
      } finally {
        setHasHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timerId);
  }, []);

  // Persist updates after initial hydration
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors.
    }
  }, [state, hasHydrated]);

  const loginDemoUser = useCallback((email?: string) => {
    setState((prev) => {
      const normalized = email?.trim().toLowerCase();
      if (normalized && prev.user.email.toLowerCase() === normalized) {
        return { ...prev, isAuthenticated: true };
      }
      return {
        ...prev,
        isAuthenticated: true,
        user: {
          ...DEFAULT_DEMO_USER,
          email: email?.trim() || DEFAULT_DEMO_USER.email,
        },
      };
    });
  }, []);

  const registerDemoUser = useCallback((input: RegisterDemoInput) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        id: makeId("user"),
        name: input.name.trim(),
        email: input.email.trim(),
        major: input.major,
        plan: "Free Starter",
        streakDays: 1,
        avatarInitials: getInitials(input.name),
      },
    }));
  }, []);

  const logoutDemoUser = useCallback(() => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState(INITIAL_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors.
    }
  }, []);

  const createStudySet = useCallback((input: CreateStudySetInput): StudySet => {
    const newSet: StudySet = {
      id: makeId("set"),
      title: input.title.trim(),
      courseCode: input.courseCode.trim().toUpperCase(),
      subject: input.subject.trim() || "General",
      mastery: 0,
      updatedAt: "Just now",
      sources: [],
      quizzes: [],
      messages: [
        {
          id: makeId("msg"),
          role: "assistant",
          content: `Welcome to ${input.title.trim()}. Upload a lecture PDF to unlock citation-backed answers and practice quizzes.`,
          timestamp: formatNowTime(),
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      studySets: [newSet, ...prev.studySets],
    }));
    return newSet;
  }, []);

  const renameStudySet = useCallback((studySetId: string, newTitle: string) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      studySets: prev.studySets.map((set) =>
        set.id === studySetId
          ? { ...set, title: trimmed, updatedAt: "Just now" }
          : set,
      ),
    }));
  }, []);

  const deleteStudySet = useCallback((studySetId: string) => {
    setState((prev) => ({
      ...prev,
      studySets: prev.studySets.filter((set) => set.id !== studySetId),
      weakTopics: prev.weakTopics.filter((wt) => wt.studySetId !== studySetId),
    }));
  }, []);

  const addPdfSource = useCallback((input: AddPdfSourceInput) => {
    const source: PdfSource = {
      id: makeId("src"),
      name: input.name.trim().endsWith(".pdf")
        ? input.name.trim()
        : `${input.name.trim()}.pdf`,
      pages: input.pages ?? 28,
      uploadedAt: "Just now",
      activeInContext: true,
      snippetPreview:
        input.snippetPreview ??
        "Key definitions, theorems, and highlighted exam concepts extracted from your uploaded document.",
    };

    setState((prev) => ({
      ...prev,
      studySets: prev.studySets.map((set) =>
        set.id === input.studySetId
          ? {
              ...set,
              updatedAt: "Just now",
              sources: [source, ...set.sources],
            }
          : set,
      ),
    }));
  }, []);

  const togglePdfSource = useCallback(
    (studySetId: string, sourceId: string) => {
      setState((prev) => ({
        ...prev,
        studySets: prev.studySets.map((set) =>
          set.id === studySetId
            ? {
                ...set,
                sources: set.sources.map((src) =>
                  src.id === sourceId
                    ? { ...src, activeInContext: !src.activeInContext }
                    : src,
                ),
              }
            : set,
        ),
      }));
    },
    [],
  );

  const sendTutorMessage = useCallback((studySetId: string, prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    const now = formatNowTime();
    const userMessage: ChatMessage = {
      id: makeId("msg-u"),
      role: "user",
      content: trimmed,
      timestamp: now,
    };

    setState((prev) => ({
      ...prev,
      studySets: prev.studySets.map((set) => {
        if (set.id !== studySetId) return set;

        const activeSources = set.sources.filter((s) => s.activeInContext);
        const primarySource = activeSources[0] ?? set.sources[0];
        const citations: ChatCitation[] = primarySource
          ? [
              {
                id: makeId("cit"),
                sourceId: primarySource.id,
                sourceName: primarySource.name,
                page: Math.max(1, Math.min(primarySource.pages, 12)),
                excerpt: primarySource.snippetPreview,
              },
            ]
          : [];

        const shouldAttachQuiz = set.messages.length % 2 === 0;
        const inlineQuiz: QuizQuestion | undefined =
          shouldAttachQuiz && primarySource
            ? {
                id: makeId("inline-q"),
                type: "mcq",
                prompt: `Quick Check: Based on ${primarySource.name}, which concept best answers "${trimmed.slice(0, 48)}${trimmed.length > 48 ? "…" : ""}"?`,
                options: [
                  "The core principle highlighted in the excerpt",
                  "An unrelated assumption outside the lecture",
                  "A deprecated textbook model",
                ],
                correctAnswer: "The core principle highlighted in the excerpt",
                explanation: primarySource.snippetPreview,
                citation: citations[0],
              }
            : undefined;

        const assistantMessage: ChatMessage = {
          id: makeId("msg-a"),
          role: "assistant",
          content: primarySource
            ? `Based on ${activeSources.length || 1} active source${activeSources.length === 1 ? "" : "s"} (primarily ${primarySource.name}), the key takeaway is: ${primarySource.snippetPreview} Review the cited page below if you'd like to practice this topic.`
            : "I don't have an active PDF in context right now. Check at least one PDF source in the left panel so I can cite exact pages for you.",
          citations,
          inlineQuiz,
          timestamp: now,
        };

        return {
          ...set,
          updatedAt: "Just now",
          messages: [...set.messages, userMessage, assistantMessage],
        };
      }),
    }));
  }, []);

  const generatePracticeQuiz = useCallback(
    (input: GenerateQuizInput): QuizRecord | undefined => {
      let created: QuizRecord | undefined;

      setState((prev) => ({
        ...prev,
        studySets: prev.studySets.map((set) => {
          if (set.id !== input.studySetId) return set;

          const activeSources = set.sources.filter((s) => s.activeInContext);
          const refSource = activeSources[0] ?? set.sources[0];
          const count = input.questionCount ?? 3;
          const qType = input.questionType ?? "mcq";

          const questions: QuizQuestion[] = Array.from(
            { length: count },
            (_, idx) => {
              const citation: ChatCitation = refSource
                ? {
                    id: makeId("cit"),
                    sourceId: refSource.id,
                    sourceName: refSource.name,
                    page: Math.min(refSource.pages, 4 + idx * 5),
                    excerpt: refSource.snippetPreview,
                  }
                : {
                    id: makeId("cit"),
                    sourceId: "none",
                    sourceName: "Lecture Notes.pdf",
                    page: 1 + idx,
                    excerpt: "Concept summary from your study set.",
                  };

              if (qType === "tf") {
                return {
                  id: makeId("q"),
                  type: "tf",
                  prompt: `${set.title} Statement ${idx + 1}: The relationship described in ${citation.sourceName} holds under standard exam conditions.`,
                  options: ["True", "False"],
                  correctAnswer: "True",
                  explanation: citation.excerpt,
                  citation,
                };
              }

              if (qType === "short") {
                return {
                  id: makeId("q"),
                  type: "short",
                  prompt: `Briefly explain concept #${idx + 1} from ${set.title} using evidence from ${citation.sourceName}.`,
                  correctAnswer: citation.excerpt,
                  explanation: citation.excerpt,
                  citation,
                };
              }

              return {
                id: makeId("q"),
                type: "mcq",
                prompt: `${set.title} Check ${idx + 1}: Which statement is best supported by ${citation.sourceName}?`,
                options: [
                  "The primary mechanism summarized in the lecture notes",
                  "An inverse relationship not supported by the text",
                  "An unverified edge case",
                  "None of the above",
                ],
                correctAnswer:
                  "The primary mechanism summarized in the lecture notes",
                explanation: citation.excerpt,
                citation,
              };
            },
          );

          created = {
            id: makeId("quiz"),
            title:
              input.title?.trim() ||
              `${set.courseCode} ${input.difficulty === "exam-hard" ? "Exam-Hard" : "Practice"} Quiz`,
            difficulty: input.difficulty,
            totalQuestions: questions.length,
            createdAt: "Just now",
            questions,
          };

          return {
            ...set,
            updatedAt: "Just now",
            quizzes: [created, ...set.quizzes],
          };
        }),
      }));

      return created;
    },
    [],
  );

  const submitQuizAttempt = useCallback((input: SubmitQuizAttemptInput) => {
    setState((prev) => {
      const clampedScore = Math.max(0, Math.min(100, Math.round(input.score)));

      const nextStudySets = prev.studySets.map((set) => {
        if (set.id !== input.studySetId) return set;

        const nextQuizzes = set.quizzes.map((quiz) =>
          quiz.id === input.quizId ? { ...quiz, score: clampedScore } : quiz,
        );
        const scoredQuizzes = nextQuizzes.filter(
          (q) => typeof q.score === "number",
        );
        const avgMastery =
          scoredQuizzes.length > 0
            ? Math.round(
                scoredQuizzes.reduce((acc, q) => acc + (q.score ?? 0), 0) /
                  scoredQuizzes.length,
              )
            : set.mastery;

        return {
          ...set,
          mastery: avgMastery,
          updatedAt: "Just now",
          quizzes: nextQuizzes,
        };
      });

      const overallAvg =
        nextStudySets.length > 0
          ? Math.round(
              nextStudySets.reduce((acc, s) => acc + s.mastery, 0) /
                nextStudySets.length,
            )
          : 0;

      const nextHistory = prev.masteryHistory.map((pt, idx) =>
        idx === prev.masteryHistory.length - 1
          ? { ...pt, score: overallAvg }
          : pt,
      );

      const nextWeakTopics = prev.weakTopics.map((wt) =>
        wt.studySetId === input.studySetId
          ? {
              ...wt,
              mastery: Math.round((wt.mastery + clampedScore) / 2),
            }
          : wt,
      );

      return {
        ...prev,
        studySets: nextStudySets,
        masteryHistory: nextHistory,
        weakTopics: nextWeakTopics,
      };
    });
  }, []);

  const value = useMemo<AppStoreContextValue>(
    () => ({
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      studySets: state.studySets,
      weakTopics: state.weakTopics,
      masteryHistory: state.masteryHistory,
      loginDemoUser,
      registerDemoUser,
      logoutDemoUser,
      resetDemoData,
      createStudySet,
      renameStudySet,
      deleteStudySet,
      addPdfSource,
      togglePdfSource,
      sendTutorMessage,
      generatePracticeQuiz,
      submitQuizAttempt,
    }),
    [
      state,
      loginDemoUser,
      registerDemoUser,
      logoutDemoUser,
      resetDemoData,
      createStudySet,
      renameStudySet,
      deleteStudySet,
      addPdfSource,
      togglePdfSource,
      sendTutorMessage,
      generatePracticeQuiz,
      submitQuizAttempt,
    ],
  );

  return (
    <AppStoreContext.Provider value={value}>
      {children}
    </AppStoreContext.Provider>
  );
}

export function useAppStore(): AppStoreContextValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error("useAppStore must be used within an AppStoreProvider");
  }
  return ctx;
}
