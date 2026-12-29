import "server-only";

import { type Model, model, models, Schema, type Types } from "mongoose";

const MAX_SOURCES = 20;

export interface StudySetSource {
  _id: Types.ObjectId;
  name: string;
  pages: number | null;
  uploadedAt: Date;
  activeInContext: boolean;
  snippetPreview: string | null;
}

export interface StudySetDocument {
  _id: Types.ObjectId;
  userId: string;
  title: string;
  courseCode: string | null;
  subject: string;
  mastery: number;
  sources: StudySetSource[];
  createdAt: Date;
  updatedAt: Date;
}

const studySetSourceSchema = new Schema<StudySetSource>({
  name: { type: String, required: true, trim: true, maxlength: 255 },
  pages: { type: Number, default: null, min: 1 },
  uploadedAt: { type: Date, default: Date.now, immutable: true },
  activeInContext: { type: Boolean, default: true },
  snippetPreview: { type: String, default: null, maxlength: 500 },
});

const studySetSchema = new Schema<StudySetDocument>(
  {
    userId: { type: String, required: true, immutable: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    courseCode: { type: String, default: null, trim: true, maxlength: 30 },
    subject: { type: String, required: true, trim: true, maxlength: 80 },
    mastery: { type: Number, default: 0, min: 0, max: 100 },
    sources: {
      type: [studySetSourceSchema],
      default: [],
      validate: {
        validator: (sources: unknown[]) => sources.length <= MAX_SOURCES,
        message: `A study set can have up to ${MAX_SOURCES} sources`,
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "study_sets",
  },
);

studySetSchema.index({ userId: 1, updatedAt: -1 });

export const StudySetModel =
  (models.StudySet as Model<StudySetDocument> | undefined) ??
  model<StudySetDocument>("StudySet", studySetSchema);
