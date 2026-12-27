import "server-only";

import { UserProfileModel } from "@/server/models/user-profile.model";

export type NewProfile = {
  authUserId: string;
  fieldOfStudy: string | null;
};

export async function findByAuthUserId(authUserId: string) {
  return UserProfileModel.findOne({ authUserId }).select("-__v").lean().exec();
}

export async function findOrCreateForAuthUser({
  authUserId,
  fieldOfStudy,
}: NewProfile) {
  return UserProfileModel.findOneAndUpdate(
    { authUserId, fieldOfStudy },
    { $setOnInsert: { authUserId, fieldOfStudy } },
    { upsert: true, returnDocument: "after" },
  )
    .select("-__v")
    .lean()
    .orFail()
    .exec();
}

export async function updateFieldOfStudy(
  authUserId: string,
  fieldOfStudy: string,
) {
  return UserProfileModel.findOneAndUpdate(
    { authUserId },
    { $set: { fieldOfStudy } },
    { returnDocument: "after", runValidators: true },
  )
    .lean()
    .exec();
}
