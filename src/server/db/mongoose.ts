import "server-only";

import mongoose, { type Mongoose } from "mongoose";

import { env } from "@/server/configs/env";

const globalForMongoose = globalThis as typeof globalThis & {
  mongoosePromise?: Promise<Mongoose>;
};

export function connectDB(): Promise<Mongoose> {
  globalForMongoose.mongoosePromise ??= mongoose
    .connect(env.MONGODB_URI, {
      dbName: env.MONGODB_DB_NAME,
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 10,
      autoIndex: env.NODE_ENV !== "production",
    })
    .catch((error: unknown) => {
      globalForMongoose.mongoosePromise = undefined;
      throw error;
    });

  return globalForMongoose.mongoosePromise;
}
