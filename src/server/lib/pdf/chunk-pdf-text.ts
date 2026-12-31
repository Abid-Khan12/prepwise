import "server-only";

import type { ExtractedPdfPage } from "./extract-pdf-text";

export interface TextChunk {
  page: number;
  chunkIndex: number;
  content: string;
}

interface ChunkOptions {
  chunkSize?: number;
  chunkOverlap?: number;
}

const BREAKPOINTS = [
  { separator: "\n\n", keep: 0 },
  { separator: ". ", keep: 1 },
  { separator: "? ", keep: 1 },
  { separator: "! ", keep: 1 },
  { separator: "\n", keep: 0 },
  { separator: " ", keep: 0 },
];

const assertValidOptions = (size: number, overlap: number) => {
  const isValid =
    Number.isInteger(size) &&
    Number.isInteger(overlap) &&
    size > 0 &&
    overlap >= 0 &&
    overlap < size;

  if (!isValid) {
    throw new Error("Invalid chunk configuration");
  }
};

const findEnd = (text: string, start: number, size: number) => {
  const limit = start + size;

  if (limit >= text.length) return text.length;

  const minEnd = start + size / 2;

  for (const { separator, keep } of BREAKPOINTS) {
    const index = text.lastIndexOf(separator, limit - keep);

    if (index > minEnd) return index + keep;
  }

  return limit;
};

const findNextStart = (
  text: string,
  start: number,
  end: number,
  overlap: number,
) => {
  const target = end - overlap;

  if (target <= start) return end;

  const offset = text.slice(target - 1, end).search(/\s/);

  return offset === -1 ? target : target + offset;
};

const splitText = (text: string, size: number, overlap: number) => {
  const parts: string[] = [];
  let start = 0;

  while (start < text.length) {
    const end = findEnd(text, start, size);
    const part = text.slice(start, end).trim();

    if (part) parts.push(part);
    if (end >= text.length) break;

    start = findNextStart(text, start, end, overlap);
  }

  return parts;
};

export function chunkPdfText(
  pages: ExtractedPdfPage[],
  { chunkSize = 1000, chunkOverlap = 150 }: ChunkOptions = {},
): TextChunk[] {
  assertValidOptions(chunkSize, chunkOverlap);

  return pages
    .flatMap(({ page, text }) =>
      splitText(text.trim(), chunkSize, chunkOverlap).map((content) => ({
        page,
        content,
      })),
    )
    .map((chunk, chunkIndex) => ({ ...chunk, chunkIndex }));
}
