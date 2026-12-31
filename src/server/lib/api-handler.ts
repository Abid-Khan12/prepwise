import "server-only";

import { unstable_rethrow } from "next/navigation";

import { ZodError } from "zod";

import logger from "@/server/configs/logger";
import { NotFoundError, ValidationError } from "@/server/lib/error";
import { UnauthorizedError } from "@/server/lib/session";

const errorResponse = (message: string, status: number) =>
  Response.json({ message }, { status });

const toErrorResponse = (error: unknown) => {
  if (error instanceof ZodError) {
    return errorResponse(error.issues[0]?.message ?? "Invalid input", 400);
  }

  if (error instanceof ValidationError) {
    return errorResponse(error.message, 400);
  }

  if (error instanceof UnauthorizedError) {
    return errorResponse("Authentication required", 401);
  }

  if (error instanceof NotFoundError) {
    return errorResponse(error.message, 404);
  }

  logger.error("API request failed:", error);

  return errorResponse("Something went wrong", 500);
};

export function withErrorHandling<Args extends unknown[]>(
  handler: (...args: Args) => Promise<Response>,
) {
  return async (...args: Args) => {
    try {
      return await handler(...args);
    } catch (error) {
      unstable_rethrow(error);

      return toErrorResponse(error);
    }
  };
}
