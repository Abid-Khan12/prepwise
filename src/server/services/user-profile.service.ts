import { connectDB } from "@/server/db/mongoose";
import { findByAuthUserId } from "@/server/repositories/user-profile.repository";

export async function getProfileForAuthUser(authUserId: string) {
  await connectDB();

  return findByAuthUserId(authUserId);
}
