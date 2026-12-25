import type { AnyFieldApi } from "@tanstack/react-form-nextjs";

export type FieldProperties = {
  field: AnyFieldApi;
  label?: string;
  placeholder?: string;
  type?: "text" | "email";
};

export type UserPlan = "Free Starter" | "Pro Student";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  major: string;
  plan: UserPlan;
  streakDays: number;
  avatarInitials: string;
}

export interface PdfSource {
  id: string;
  name: string;
  pages: number;
  uploadedAt: string;
  activeInContext: boolean;
  snippetPreview: string;
}

export interface ChatCitation {
  id: string;
  sourceId: string;
  sourceName: string;
  page: number;
  excerpt: string;
}

export type QuizQuestionType = "mcq" | "tf" | "short";
export type QuizDifficulty = "standard" | "exam-hard";

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  citation: ChatCitation;
}

export interface QuizRecord {
  id: string;
  title: string;
  difficulty: QuizDifficulty;
  score?: number;
  totalQuestions: number;
  createdAt: string;
  questions: QuizQuestion[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: ChatCitation[];
  inlineQuiz?: QuizQuestion;
  timestamp: string;
}

export interface StudySet {
  id: string;
  title: string;
  courseCode: string;
  subject: string;
  mastery: number;
  updatedAt: string;
  sources: PdfSource[];
  quizzes: QuizRecord[];
  messages: ChatMessage[];
}

export interface WeakTopic {
  id: string;
  topic: string;
  studySetId: string;
  studySetTitle: string;
  mastery: number;
}

export interface MasteryPoint {
  day: string;
  score: number;
  studySetId?: string;
}
