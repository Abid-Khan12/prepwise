import "server-only";

import type { PipelineStage } from "mongoose";

import type { CreateStudySetInput } from "@/schema/study-set/create";
import type { GetStudySetsInput } from "@/schema/study-set/get";
import type { UpdateStudySetInput } from "@/schema/study-set/update";
import { StudySetModel } from "@/server/models/study-set.model";

const SORT_STAGES: Record<GetStudySetsInput["sort"], Record<string, -1>> = {
  "recently-opened": { updatedAt: -1, _id: -1 },
  "highest-mastery": { mastery: -1, _id: -1 },
  "most-pdfs": { pdfCount: -1, _id: -1 },
};

function buildFilter(userId: string, search: string) {
  if (!search) return { userId };

  const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");

  return {
    userId,
    $or: [{ title: regex }, { courseCode: regex }, { subject: regex }],
  };
}

export async function createStudySet(
  userId: string,
  data: CreateStudySetInput,
) {
  const studySet = await StudySetModel.create({ ...data, userId });

  return studySet.toObject();
}

export async function getStudySets(
  userId: string,
  { search, sort, page, limit }: GetStudySetsInput,
) {
  const filter = buildFilter(userId, search);

  const pipeline: PipelineStage[] = [
    { $match: filter },
    { $addFields: { pdfCount: { $size: { $ifNull: ["$sources", []] } } } },
    { $sort: SORT_STAGES[sort] },
    { $skip: (page - 1) * limit },
    { $limit: limit },
    {
      $project: {
        _id: 0,
        id: { $toString: "$_id" },
        title: 1,
        courseCode: 1,
        subject: 1,
        mastery: 1,
        pdfCount: 1,
        updatedAt: 1,
      },
    },
  ];

  const [studySets, total] = await Promise.all([
    StudySetModel.aggregate(pipeline),
    StudySetModel.countDocuments(filter),
  ]);

  return { studySets, total };
}

export async function deleteStudySet(userId: string, studySetId: string) {
  return StudySetModel.findOneAndDelete({ _id: studySetId, userId })
    .lean()
    .exec();
}

export async function updateStudySet(
  userId: string,
  studySetId: string,
  data: UpdateStudySetInput,
) {
  return StudySetModel.findOneAndUpdate(
    { _id: studySetId, userId },
    { $set: data },
    { returnDocument: "after", runValidators: true },
  )
    .lean()
    .exec();
}
