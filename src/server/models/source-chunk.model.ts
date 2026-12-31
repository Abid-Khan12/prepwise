import "server-only";

import { type Model, model, models, Schema, type Types } from "mongoose";

export interface SourceChunkDocument {
  _id: Types.ObjectId;
  studySetId: Types.ObjectId;
  sourceId: Types.ObjectId;
  userId: string;
  chunkIndex: number;
  page: number;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const immutableObjectId = (ref: string) => ({
  type: Schema.Types.ObjectId,
  ref,
  required: true,
  immutable: true,
});

const immutableInteger = (min: number) => ({
  type: Number,
  required: true,
  immutable: true,
  min,
  validate: {
    validator: Number.isInteger,
    message: "{PATH} must be an integer",
  },
});

const sourceChunkSchema = new Schema<SourceChunkDocument>(
  {
    studySetId: immutableObjectId("StudySet"),
    sourceId: immutableObjectId("StudySetSource"),
    userId: {
      type: String,
      required: true,
      immutable: true,
      trim: true,
    },
    chunkIndex: immutableInteger(0),
    page: immutableInteger(1),
    content: {
      type: String,
      required: true,
      immutable: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "source_chunks",
    strict: "throw",
  },
);

sourceChunkSchema.index({ sourceId: 1, chunkIndex: 1 }, { unique: true });

sourceChunkSchema.index({
  userId: 1,
  studySetId: 1,
  sourceId: 1,
  chunkIndex: 1,
});

export const SourceChunkModel =
  (models.SourceChunk as Model<SourceChunkDocument> | undefined) ??
  model<SourceChunkDocument>("SourceChunk", sourceChunkSchema);
