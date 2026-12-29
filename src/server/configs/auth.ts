import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import z from "zod";

import { AVATAR_STYLES } from "@/lib/avatar-options";
import { env } from "@/server/configs/env";
import { db, mongoClient } from "@/server/db/mongo-client";

export const auth = betterAuth({
  appName: "PrepWise",
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client: mongoClient,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  user: {
    additionalFields: {
      avatarStyle: {
        type: "string",
        required: false,
        defaultValue: "lorelei",
        input: true,
        validator: { input: z.enum(AVATAR_STYLES) },
      },
      fieldOfStudy: {
        type: "string",
        required: false,
        input: true,
        validator: {
          input: z.string().trim().max(100),
        },
      },
    },
  },

  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  rateLimit: {
    storage: "database",
  },
  plugins: [nextCookies()],
});
