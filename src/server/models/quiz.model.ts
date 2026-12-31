import "server-only";

import { type Model, model, models, Schema, type Types } from "mongoose";

export const QUESTION_TYPES = ["multiple-choice", "true-false"] as const;

export type QuizQuestionType = (typeof QUESTION_TYPES)[number];

export interface QuizOption {
  value: string;
  label: string;
}

export interface QuizCitation {
  sourceId: Types.ObjectId;
  page: number;
  excerpt: string;
}

export interface QuizQuestionDocument {
  _id: Types.ObjectId;
  type: QuizQuestionType;
  question: string;
  options: QuizOption[];
  correctAnswer: string;
  explanation: string;
  citations: QuizCitation[];
}

export interface QuizDocument {
  _id: Types.ObjectId;
  studySetId: Types.ObjectId;
  userId: string;
  title: string;
  questions: QuizQuestionDocument[];
  createdAt: Date;
  updatedAt: Date;
}

const quizOptionSchema = new Schema<QuizOption>(
  {
    value: { type: String, required: true, trim: true, maxlength: 50 },
    label: { type: String, required: true, trim: true, maxlength: 500 },
  },
  { _id: false },
);

const quizCitationSchema = new Schema<QuizCitation>(
  {
    sourceId: {
      type: Schema.Types.ObjectId,
      ref: "StudySetSource",
      required: true,
    },
    page: { type: Number, required: true, min: 1 },
    excerpt: { type: String, required: true, trim: true, maxlength: 1000 },
  },
  { _id: false },
);

const quizQuestionSchema = new Schema<QuizQuestionDocument>({
  type: {
    type: String,
    enum: ["multiple-choice", "true-false"],
    required: true,
  },
  question: { type: String, required: true, trim: true, maxlength: 1000 },
  options: { type: [quizOptionSchema], required: true },
  correctAnswer: { type: String, required: true },
  explanation: { type: String, required: true, trim: true, maxlength: 2000 },
  citations: { type: [quizCitationSchema], default: [] },
});

quizQuestionSchema.pre("validate", function () {
  const values = this.options.map((option) => option.value);
  const isValid =
    this.type === "true-false"
      ? values.length === 2 &&
        values.includes("true") &&
        values.includes("false")
      : values.length >= 2 && values.length <= 4;

  if (!isValid || new Set(values).size !== values.length) {
    this.invalidate("options", "Invalid options for question type");
  }

  if (!values.includes(this.correctAnswer)) {
    this.invalidate("correctAnswer", "Correct answer must match an option");
  }
});

const quizSchema = new Schema<QuizDocument>(
  {
    studySetId: {
      type: Schema.Types.ObjectId,
      ref: "StudySet",
      required: true,
      immutable: true,
    },
    userId: {
      type: String,
      required: true,
      immutable: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    questions: {
      type: [quizQuestionSchema],
      validate: {
        validator: (questions: unknown[]) =>
          questions.length > 0 && questions.length <= 50,
        message: "A quiz needs 1 to 50 questions",
      },
    },
  },
  { timestamps: true, versionKey: false, collection: "quizzes" },
);

quizSchema.index({ userId: 1, studySetId: 1, createdAt: -1 });

export const QuizModel =
  (models.Quiz as Model<QuizDocument> | undefined) ??
  model<QuizDocument>("Quiz", quizSchema);
