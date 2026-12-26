import "server-only";

import { unstable_rethrow } from "next/navigation";

import { UnauthorizedError } from "@/server/lib/session";

export function withErrorHandling(handler: () => Promise<Response>) {
  return async () => {
    try {
      return await handler();
    } catch (error) {
      unstable_rethrow(error);

      if (error instanceof UnauthorizedError) {
        return Response.json(
          { message: "Authentication required" },
          { status: 401 },
        );
      }

      console.error("API request failed:", error);

      return Response.json(
        { message: "Something went wrong" },
        { status: 500 },
      );
    }
  };
}
