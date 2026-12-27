import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import z from "zod";

import { AVATAR_STYLES } from "@/lib/avatar-options";
import { env } from "@/server/configs/env";
import logger from "@/server/configs/logger";
import { db, mongoClient } from "@/server/db/mongo-client";
import { ensureProfileForAuthUser } from "@/server/services/profile-provisioning.service";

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
    },
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          try {
            await ensureProfileForAuthUser({
              authUserId: user.id,
              fieldOfStudy: null,
            });
          } catch (error) {
            logger.error("Profile creation failed", user.id, error);
          }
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
