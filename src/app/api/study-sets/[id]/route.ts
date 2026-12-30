import { withErrorHandling } from "@/server/lib/api-handler";
import { requireSession } from "@/server/lib/session";
import { deleteStudySet } from "@/server/services/study-set.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const DELETE = withErrorHandling(
  async (_request: Request, { params }: RouteContext) => {
    const { user } = await requireSession();
    const { id } = await params;

    await deleteStudySet(user.id, id);

    return new Response(null, { status: 204 });
  },
);
