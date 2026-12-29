import z from "zod";

export const createStudySetSchema = z.strictObject({
  title: z
    .string()
    .trim()
    .min(1, "Study set title is required")
    .max(120, "Title cannot exceed 120 characters"),
  courseCode: z
    .string()
    .trim()
    .max(30, "Course code cannot exceed 30 characters")
    .optional(),
  subject: z
    .string()
    .trim()
    .min(1, "Subject is required")
    .max(80, "Subject cannot exceed 80 characters"),
});

export type CreateStudySetInput = z.output<typeof createStudySetSchema>;
