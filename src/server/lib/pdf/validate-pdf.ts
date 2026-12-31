import "server-only";

import { uploadSourceSchema } from "@/schema/source/upload";
import { ValidationError } from "@/server/lib/error";

const PDF_SIGNATURE = Buffer.from("%PDF-");

const hasPdfSignature = (buffer: Buffer) =>
  buffer.subarray(0, PDF_SIGNATURE.length).equals(PDF_SIGNATURE);

export async function validatePdfUpload(file: File) {
  const metadata = uploadSourceSchema.parse({
    name: file.name,
    mimeType: file.type,
    size: file.size,
  });

  const buffer = Buffer.from(await file.arrayBuffer());

  if (!hasPdfSignature(buffer)) {
    throw new ValidationError("Invalid PDF file signature");
  }

  return { metadata, buffer };
}
