import { connectDB } from "@/server/db/mongoose";
import {
  findByAuthUserId,
  updateFieldOfStudy,
} from "@/server/repositories/user-profile.repository";
import { UpdateUserProfileInput } from "@/server/validators/user-profile.validator";

export async function getProfileForAuthUser(authUserId: string) {
  await connectDB();

  return findByAuthUserId(authUserId);
}

export async function updateProfileForAuthUser(
  authUserId: string,
  { fieldOfStudy }: UpdateUserProfileInput,
) {
  await connectDB();

  return updateFieldOfStudy(authUserId, fieldOfStudy);
}
