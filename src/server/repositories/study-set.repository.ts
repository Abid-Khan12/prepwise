import "server-only";

import type { CreateStudySetInput } from "@/schema/study-set/create";
import { StudySetModel } from "@/server/models/study-set.model";

export async function createStudySet(
  userId: string,
  data: CreateStudySetInput,
) {
  const studySet = await StudySetModel.create({ ...data, userId });

  return studySet.toObject();
}
