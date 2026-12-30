import "server-only";

import { unstable_rethrow } from "next/navigation";

import logger from "@/server/configs/logger";
import { NotFoundError } from "@/server/lib/error";
import { UnauthorizedError } from "@/server/lib/session";

export function withErrorHandling<Args extends unknown[]>(
  handler: (...args: Args) => Promise<Response>,
) {
  return async (...args: Args) => {
    try {
      return await handler(...args);
    } catch (error) {
      unstable_rethrow(error);

      if (error instanceof UnauthorizedError) {
        return Response.json(
          { message: "Authentication required" },
          { status: 401 },
        );
      }

      if (error instanceof NotFoundError) {
        return Response.json({ message: error.message }, { status: 404 });
      }

      logger.error("API request failed:", error);

      return Response.json(
        { message: "Something went wrong" },
        { status: 500 },
      );
    }
  };
}
