import z from "zod";

import { withErrorHandling } from "@/server/lib/api-handler";
import { requireSession } from "@/server/lib/session";
import {
  getProfileForAuthUser,
  updateProfileForAuthUser,
} from "@/server/services/user-profile.service";
import { updateUserProfileSchema } from "@/server/validators/user-profile.validator";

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

export const PATCH = withErrorHandling(async (request: Request) => {
  const { user } = await requireSession();

  const body: unknown = await request.json().catch(() => null);
  const validation = updateUserProfileSchema.safeParse(body);

  if (!validation.success) {
    return Response.json(
      {
        message: "Invalid profile data",
        errors: z.flattenError(validation.error),
      },
      { status: 400 },
    );
  }

  const profile = await updateProfileForAuthUser(user.id, validation.data);

  if (!profile) {
    return Response.json({ message: "Profile not found" }, { status: 404 });
  }

  return Response.json({
    message: "Profile updated successfully",
    profile: { fieldOfStudy: profile.fieldOfStudy },
  });
});
