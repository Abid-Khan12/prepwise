import { z } from "zod";

export const FIELD_OF_STUDY_OPTIONS = [
  { value: "biology", label: "Biology & Pre-Med" },
  { value: "cs", label: "Computer Science & Engineering" },
  { value: "economics", label: "Economics & Finance" },
  { value: "neuroscience", label: "Neuroscience & Psychology" },
  { value: "law", label: "Law & Political Science" },
  { value: "humanities", label: "History & Humanities" },
] as const;

export const registerSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .trim(),
  email: z.email("Enter a valid email address.").trim(),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters.", abort: true })
    .regex(/[A-Za-z]/, {
      error: "Password must include at least one letter.",
      abort: true,
    })
    .regex(/[0-9]/, {
      error: "Password must include at least one number.",
      abort: true,
    }),
  major: z.string().min(1, "Please select your field of study."),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
