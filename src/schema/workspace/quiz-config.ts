import { z } from "zod";

export const quizConfigSchema = z.object({
  questionTypes: z
    .array(z.enum(["mcq", "tf", "short"]))
    .min(1, "Select at least one question type."),
  difficulty: z.enum(["standard", "exam-hard"]),
  questionCount: z
    .number()
    .int()
    .min(5, "Minimum 5 questions.")
    .max(30, "Maximum 30 questions."),
});

export type QuizConfigFormValues = z.infer<typeof quizConfigSchema>;
