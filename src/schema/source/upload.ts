import z from "zod";

export const MAX_PDF_SIZE = 10 * 1024 * 1024;
export const PDF_MIME_TYPE = "application/pdf";

export const uploadSourceSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "File name is required")
    .max(255, "File name is too long"),
  mimeType: z.literal(PDF_MIME_TYPE, {
    message: "Only PDF files are supported",
  }),
  size: z
    .number()
    .int()
    .positive("The uploaded PDF is empty")
    .max(MAX_PDF_SIZE, "PDF must not exceed 10 MB"),
});

export type UploadSourceInput = z.infer<typeof uploadSourceSchema>;
