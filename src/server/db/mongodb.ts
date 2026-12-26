import "server-only";

import { db } from "./mongo-client";

export async function verifyMongoConnection(): Promise<void> {
  await db.command({ ping: 1 });
}
