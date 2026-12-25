import { z } from "zod";

export const SUBJECT_OPTIONS = [
  { value: "Biology", label: "Biology" },
  { value: "Chemistry", label: "Chemistry" },
  { value: "Computer Science", label: "Computer Science" },
  { value: "Economics", label: "Economics" },
  { value: "Law", label: "Law & Policy" },
  { value: "Neuroscience", label: "Neuroscience" },
  { value: "Mathematics", label: "Mathematics" },
  { value: "Humanities", label: "History & Humanities" },
] as const;

export const createStudySetSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters."),
  courseCode: z
    .string()
    .trim()
    .min(2, "Course code is required (e.g. BIO-204)."),
  subject: z.string().min(1, "Please select a subject."),
});

export type CreateStudySetFormValues = z.infer<typeof createStudySetSchema>;
