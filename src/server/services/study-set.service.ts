import "server-only";

import type { CreateStudySetInput } from "@/schema/study-set/create";
import { connectDB } from "@/server/db/mongoose";
import * as studySetRepository from "@/server/repositories/study-set.repository";

export async function createStudySet(
  userId: string,
  data: CreateStudySetInput,
) {
  await connectDB();

  return studySetRepository.createStudySet(userId, data);
}
