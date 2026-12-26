import { z } from "zod";

export const registerSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .trim(),
  email: z.email("Enter a valid email address.").trim(),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters.", abort: true })
    .max(128, { error: "Password must be under 128 characters.", abort: true })
    .regex(/[A-Za-z]/, {
      error: "Password must include at least one letter.",
      abort: true,
    })
    .regex(/[0-9]/, {
      error: "Password must include at least one number.",
      abort: true,
    }),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
