import { z } from "zod";

import { createStudySetSchema } from "@/schema/study-set/create";
import { getStudySetsSchema } from "@/schema/study-set/get";
import { withErrorHandling } from "@/server/lib/api-handler";
import { requireSession } from "@/server/lib/session";
import * as studySetServices from "@/server/services/study-set.service";

export const POST = withErrorHandling(async (request: Request) => {
  const { user } = await requireSession();

  const body: unknown = await request.json().catch(() => null);
  const validation = createStudySetSchema.safeParse(body);

  if (!validation.success) {
    return Response.json(
      {
        message: "Invalid study set data",
        errors: z.flattenError(validation.error),
      },
      { status: 400 },
    );
  }

  const studySet = await studySetServices.createStudySet(
    user.id,
    validation.data,
  );

  return Response.json(
    {
      studySet: {
        id: studySet._id.toString(),
        title: studySet.title,
        courseCode: studySet.courseCode,
        subject: studySet.subject,
        mastery: studySet.mastery,
        createdAt: studySet.createdAt,
      },
    },
    { status: 201 },
  );
});

export const GET = withErrorHandling(async (request: Request) => {
  const { user } = await requireSession();
  const { searchParams } = new URL(request.url);
  const validation = getStudySetsSchema.safeParse(
    Object.fromEntries(searchParams),
  );

  if (!validation.success) {
    return Response.json(
      {
        message: "Invalid study set filters",
        errors: z.flattenError(validation.error),
      },
      { status: 400 },
    );
  }

  const result = await studySetServices.getStudySets(user.id, validation.data);

  return Response.json(result, {
    headers: { "Cache-Control": "private, no-store" },
  });
});
