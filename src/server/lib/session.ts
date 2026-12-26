import "server-only";

import { cache } from "react";
import { headers } from "next/headers";

import { auth } from "@/server/configs/auth";

export class UnauthorizedError extends Error {
  constructor() {
    super("Authentication required");
    this.name = "UnauthorizedError";
  }
}

export const getCurrentSession = cache(async () =>
  auth.api.getSession({
    headers: await headers(),
  }),
);

export async function requireSession() {
  const session = await getCurrentSession();

  if (!session) throw new UnauthorizedError();

  return session;
}
