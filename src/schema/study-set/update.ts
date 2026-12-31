import z from "zod";

import { createStudySetSchema } from "@/schema/study-set/create";

export const updateStudySetSchema = z
  .strictObject({
    title: createStudySetSchema.shape.title,
    subject: createStudySetSchema.shape.subject,
    courseCode: z
      .string()
      .trim()
      .max(30, "Course code cannot exceed 30 characters"),
  })
  .refine((data) => Object.keys(data).length > 0, {
    error: "At least one field is required to update",
  });

export type UpdateStudySetInput = z.output<typeof updateStudySetSchema>;
