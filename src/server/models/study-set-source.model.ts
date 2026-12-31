import "server-only";

import { type Model, model, models, Schema, type Types } from "mongoose";

export const SOURCE_PROCESSING_STATUSES = [
  "pending",
  "processing",
  "completed",
  "failed",
] as const;

export const SOURCE_MIME_TYPES = ["application/pdf"] as const;

export type SourceProcessingStatus =
  (typeof SOURCE_PROCESSING_STATUSES)[number];

export interface StudySetSourceDocument {
  _id: Types.ObjectId;
  studySetId: Types.ObjectId;
  userId: string;
  name: string;
  mimeType: (typeof SOURCE_MIME_TYPES)[number];
  size: number;
  pages: number | null;
  activeInContext: boolean;
  snippetPreview: string | null;
  processingStatus: SourceProcessingStatus;
  processingError: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const isNullOrInteger = (value: number | null) =>
  value === null || Number.isInteger(value);

const nullableString = (maxlength: number) => ({
  type: String,
  default: null,
  trim: true,
  maxlength,
});

const studySetSourceSchema = new Schema<StudySetSourceDocument>(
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
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 255,
    },
    mimeType: {
      type: String,
      required: true,
      immutable: true,
      enum: SOURCE_MIME_TYPES,
    },
    size: {
      type: Number,
      required: true,
      immutable: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "{PATH} must be an integer",
      },
    },
    pages: {
      type: Number,
      default: null,
      min: 1,
      validate: {
        validator: isNullOrInteger,
        message: "{PATH} must be an integer",
      },
    },
    activeInContext: {
      type: Boolean,
      default: true,
    },
    snippetPreview: nullableString(500),
    processingStatus: {
      type: String,
      required: true,
      enum: SOURCE_PROCESSING_STATUSES,
      default: "pending",
    },
    processingError: nullableString(2000),
  },
  {
    timestamps: true,
    versionKey: false,
    strict: "throw",
  },
);

studySetSourceSchema.index({ studySetId: 1, createdAt: -1 });
studySetSourceSchema.index({ userId: 1, studySetId: 1, createdAt: -1 });

export const StudySetSourceModel =
  (models.StudySetSource as Model<StudySetSourceDocument> | undefined) ??
  model<StudySetSourceDocument>("StudySetSource", studySetSourceSchema);
