import "server-only";

import { z } from "zod";

const required = (name: string) => ({ error: `${name} is required` });

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  MONGODB_URI: z
    .string(required("MONGODB_URI"))
    .regex(
      /^mongodb(\+srv)?:\/\//,
      "Must start with mongodb:// or mongodb+srv://",
    ),
  MONGODB_DB_NAME: z
    .string(required("MONGODB_DB_NAME"))
    .min(1, "MONGODB_DB_NAME is empty"),
  BETTER_AUTH_SECRET: z
    .string(required("BETTER_AUTH_SECRET"))
    .min(32, "Must be at least 32 characters"),
  BETTER_AUTH_URL: z.url({
    protocol: /^https?$/,
    error: "Must be a valid http(s) URL",
  }),
});

function parseEnv() {
  const result = envSchema.safeParse(process.env);

  if (result.success) return result.data;

  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(result.error)}`,
  );
}

export const env = parseEnv();
