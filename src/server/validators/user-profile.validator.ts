import z from "zod";

export const updateUserProfileSchema = z.strictObject({
  fieldOfStudy: z
    .string({ error: "Field of study is required" })
    .trim()
    .min(1, "Field of study is required")
    .max(100, "Field of study must be 100 characters or less"),
});

export type UpdateUserProfileInput = z.infer<typeof updateUserProfileSchema>;
