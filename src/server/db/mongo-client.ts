import "server-only";

import { MongoClient } from "mongodb";

import { env } from "@/server/configs/env";

const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

function createMongoClient() {
  return new MongoClient(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
  });
}

export const mongoClient = globalForMongo.mongoClient ?? createMongoClient();

export const db = mongoClient.db(env.MONGODB_DB_NAME);

if (env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = mongoClient;
}
