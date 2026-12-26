import "server-only";

import { connectDB } from "@/server/db/mongoose";
import {
  findOrCreateForAuthUser,
  NewProfile,
} from "@/server/repositories/user-profile.repository";

export async function ensureProfileForAuthUser(input: NewProfile) {
  await connectDB();

  return findOrCreateForAuthUser(input);
}
