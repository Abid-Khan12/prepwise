import { withErrorHandling } from "@/server/lib/api-handler";
import { requireSession } from "@/server/lib/session";
import { getProfileForAuthUser } from "@/server/services/user-profile.service";

export const GET = withErrorHandling(async () => {
  const { user } = await requireSession();
  const profile = await getProfileForAuthUser(user.id);

  if (!profile) {
    return Response.json({ message: "Profile not found" }, { status: 404 });
  }

  return Response.json(
    { profile: { fieldOfStudy: profile.fieldOfStudy ?? null } },
    { headers: { "Cache-Control": "private, no-store" } },
  );
});
