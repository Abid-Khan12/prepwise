import z from "zod";

import { updateStudySetSchema } from "@/schema/study-set/update";
import { withErrorHandling } from "@/server/lib/api-handler";
import { requireSession } from "@/server/lib/session";
import * as studySetServices from "@/server/services/study-set.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const DELETE = withErrorHandling(
  async (_request: Request, { params }: RouteContext) => {
    const { user } = await requireSession();
    const { id } = await params;

    await studySetServices.deleteStudySet(user.id, id);

    return new Response(null, { status: 204 });
  },
);

export const PATCH = withErrorHandling(
  async (request: Request, { params }: RouteContext) => {
    const { user } = await requireSession();
    const { id } = await params;

    const body: unknown = await request.json().catch(() => null);
    const validation = updateStudySetSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        {
          message: "Invalid study set data",
          errors: z.flattenError(validation.error),
        },
        { status: 400 },
      );
    }

    const studySet = await studySetServices.updateStudySet(
      user.id,
      id,
      validation.data,
    );

    return Response.json({ studySet });
  },
);
