import z from "zod";

export const getStudySetsSchema = z.object({
  search: z.string().trim().max(100).default(""),
  sort: z
    .enum(["recently-opened", "highest-mastery", "most-pdfs"])
    .default("recently-opened"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type GetStudySetsInput = z.output<typeof getStudySetsSchema>;
