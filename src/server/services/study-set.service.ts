import "server-only";

import { isObjectIdOrHexString } from "mongoose";

import type { CreateStudySetInput } from "@/schema/study-set/create";
import { GetStudySetsInput } from "@/schema/study-set/get";
import { connectDB } from "@/server/db/mongoose";
import { NotFoundError } from "@/server/lib/error";
import * as studySetRepository from "@/server/repositories/study-set.repository";

export async function createStudySet(
  userId: string,
  data: CreateStudySetInput,
) {
  await connectDB();

  return studySetRepository.createStudySet(userId, data);
}

export async function getStudySets(userId: string, filters: GetStudySetsInput) {
  await connectDB();

  const { studySets, total } = await studySetRepository.getStudySets(
    userId,
    filters,
  );
  const { page, limit } = filters;
  const totalPages = Math.ceil(total / limit);

  return {
    studySets,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

export async function deleteStudySet(userId: string, studySetId: string) {
  if (!isObjectIdOrHexString(studySetId)) {
    throw new NotFoundError("Study set");
  }

  await connectDB();

  const deleted = await studySetRepository.deleteStudySet(userId, studySetId);

  if (!deleted) throw new NotFoundError("Study set");
}
