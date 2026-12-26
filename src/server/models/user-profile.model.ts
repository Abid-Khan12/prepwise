import "server-only";

import {
  type InferSchemaType,
  type Model,
  model,
  models,
  Schema,
} from "mongoose";

const userProfileSchema = new Schema(
  {
    authUserId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
    },
    fieldOfStudy: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "user_profiles",
  },
);

export type UserProfile = InferSchemaType<typeof userProfileSchema>;

export const UserProfileModel =
  (models.UserProfile as Model<UserProfile> | undefined) ??
  model<UserProfile>("UserProfile", userProfileSchema);
