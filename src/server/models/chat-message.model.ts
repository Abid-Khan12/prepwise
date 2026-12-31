import "server-only";

import { type Model, model, models, Schema, type Types } from "mongoose";

export const CHAT_ROLES = ["user", "assistant"] as const;

export type ChatMessageRole = (typeof CHAT_ROLES)[number];

export interface ChatCitation {
  sourceId: Types.ObjectId;
  page: number;
  excerpt: string;
}

export interface ChatMessageDocument {
  _id: Types.ObjectId;
  studySetId: Types.ObjectId;
  userId: string;
  role: ChatMessageRole;
  content: string;
  citations: ChatCitation[];
  quizId: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const chatCitationSchema = new Schema<ChatCitation>(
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

const chatMessageSchema = new Schema<ChatMessageDocument>(
  {
    studySetId: {
      type: Schema.Types.ObjectId,
      ref: "StudySet",
      required: true,
      immutable: true,
    },
    userId: { type: String, required: true, immutable: true },
    role: { type: String, enum: CHAT_ROLES, required: true, immutable: true },
    content: { type: String, required: true, trim: true, maxlength: 20_000 },
    citations: { type: [chatCitationSchema], default: [] },
    quizId: { type: Schema.Types.ObjectId, ref: "Quiz", default: null },
  },
  { timestamps: true, versionKey: false, collection: "chat_messages" },
);

chatMessageSchema.index({ userId: 1, studySetId: 1, createdAt: 1 });

export const ChatMessageModel =
  (models.ChatMessage as Model<ChatMessageDocument> | undefined) ??
  model<ChatMessageDocument>("ChatMessage", chatMessageSchema);
