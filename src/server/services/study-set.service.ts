import "server-only";

import { isObjectIdOrHexString } from "mongoose";

import type { CreateStudySetInput } from "@/schema/study-set/create";
import type { GetStudySetsInput } from "@/schema/study-set/get";
import type { UpdateStudySetInput } from "@/schema/study-set/update";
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

export async function updateStudySet(
  userId: string,
  studySetId: string,
  data: UpdateStudySetInput,
) {
  if (!isObjectIdOrHexString(studySetId)) {
    throw new NotFoundError("Study set");
  }

  await connectDB();

  const studySet = await studySetRepository.updateStudySet(
    userId,
    studySetId,
    data,
  );

  if (!studySet) throw new NotFoundError("Study set");

  return {
    id: studySet._id.toString(),
    title: studySet.title,
    courseCode: studySet.courseCode,
    subject: studySet.subject,
    updatedAt: studySet.updatedAt,
  };
}
