import { z } from "zod";

import { createStudySetSchema } from "@/schema/study-set/create";
import { withErrorHandling } from "@/server/lib/api-handler";
import { requireSession } from "@/server/lib/session";
import { createStudySet } from "@/server/services/study-set.service";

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

  const studySet = await createStudySet(user.id, validation.data);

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
