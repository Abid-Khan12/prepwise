import z from "zod";

import { AVATAR_STYLES } from "@/lib/avatar-options";
import { updateUserProfileSchema } from "@/server/validators/user-profile.validator";

export const profileFormSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters").max(50),
  fieldOfStudy: updateUserProfileSchema.shape.fieldOfStudy,
  avatarStyle: z.enum(AVATAR_STYLES),
});

export const passwordFormSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, { error: "Password must be at least 8 characters.", abort: true })
      .max(128, {
        error: "Password must be under 128 characters.",
        abort: true,
      })
      .regex(/[A-Za-z]/, {
        error: "Password must include at least one letter.",
        abort: true,
      })
      .regex(/[0-9]/, {
        error: "Password must include at least one number.",
        abort: true,
      }),
    confirmPassword: z
      .string()
      .min(1, { error: "Confirm your new password", abort: true }),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords don't match",
    abort: true,
  });
