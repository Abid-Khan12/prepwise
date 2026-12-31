import "server-only";

import { PDFParse } from "pdf-parse";

import logger from "@/server/configs/logger";
import { ValidationError } from "@/server/lib/error";

export interface ExtractedPdfPage {
  page: number;
  text: string;
}

export interface ExtractedPdf {
  totalPages: number;
  pages: ExtractedPdfPage[];
}

const ERROR_MESSAGES: Record<string, string> = {
  PasswordException: "The PDF is password-protected.",
  InvalidPDFException: "The file is not a valid PDF or is corrupted.",
};

const normalizeText = (text: string) =>
  text
    .replace(/\u0000/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const toExtractionError = (error: unknown) => {
  const message = error instanceof Error && ERROR_MESSAGES[error.name];

  return message
    ? new ValidationError(message, { cause: error })
    : new Error("Failed to extract text from the PDF.", { cause: error });
};

const parsePdf = async (buffer: Buffer): Promise<ExtractedPdf> => {
  const parser = new PDFParse({ data: new Uint8Array(buffer) });

  try {
    const { pages, total } = await parser.getText();

    return {
      totalPages: total,
      pages: pages.map(({ num, text }) => ({
        page: num,
        text: normalizeText(text),
      })),
    };
  } catch (error) {
    throw toExtractionError(error);
  } finally {
    await parser.destroy().catch(logger.error);
  }
};

export async function extractPdfText(buffer: Buffer): Promise<ExtractedPdf> {
  if (buffer.length === 0) {
    throw new Error("The PDF file is empty.");
  }

  const result = await parsePdf(buffer);

  if (!result.pages.some(({ text }) => text)) {
    throw new Error(
      "No readable text found in the PDF. The document might contain scanned pages.",
    );
  }

  return result;
}
