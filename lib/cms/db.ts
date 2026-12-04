import "server-only";
import { Binary, MongoClient, type Db } from "mongodb";
import type { Article } from "./article";

export type PostDoc = {
  _id: string;
  version: number;
  draft: Article;
  live: Article | null;
  draft_slug: string;
  live_slug: string | null;
  position: number;
  // Set when a built-in post (from lib/blog-data.ts) is deleted, so it stays hidden.
  deleted?: boolean;
};

export type MediaDoc = {
  _id: string;
  name: string;
  image: Binary;
  createdAt: number;
};

export type SettingDoc = {
  _id: string;
  value: string;
};

export type SessionDoc = {
  _id: string;
  expires: Date;
};

export type LoginLimitDoc = {
  // A hash of the visitor's IP address, so one visitor can't lock out everyone.
  _id: string;
  attempts: number;
  expires: number;
  // Lets MongoDB remove old counters on its own.
  expireAt: Date;
};

const globalForMongo = globalThis as typeof globalThis & {
  __cmsMongoReady?: Promise<Db>;
};

function resolveConnection() {
  const uri =
    process.env.MONGODB_URI ||
    (process.env.CMS_DATABASE_URL?.startsWith("mongodb")
      ? process.env.CMS_DATABASE_URL
      : "mongodb://127.0.0.1:27017");
  if (process.env.MONGODB_DB) {
    return { uri, dbName: process.env.MONGODB_DB };
  }
  try {
    const pathname = new URL(uri).pathname.replace(/^\/+|\/+$/g, "");
    return { uri, dbName: pathname || "ar_digital_marketing" };
  } catch {
    return { uri, dbName: "ar_digital_marketing" };
  }
}

async function openDatabase(): Promise<Db> {
  const { uri, dbName } = resolveConnection();
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
  try {
    await client.connect();
    const db = client.db(dbName);
    await Promise.all([
      db
        .collection<PostDoc>("posts")
        .createIndex({ draft_slug: 1 }, { unique: true }),
      // Post lists are sorted newest first.
      db.collection<PostDoc>("posts").createIndex({ position: -1, _id: 1 }),
      db
        .collection<PostDoc>("posts")
        .createIndex(
          { live_slug: 1 },
          {
            unique: true,
            partialFilterExpression: { live_slug: { $type: "string" } },
          },
        ),
      db
        .collection<SessionDoc>("sessions")
        .createIndex({ expires: 1 }, { expireAfterSeconds: 0 }),
      db
        .collection<LoginLimitDoc>("login_limit")
        .createIndex({ expireAt: 1 }, { expireAfterSeconds: 0 }),
    ]);
    return db;
  } catch (error) {
    await client.close().catch(() => {});
    throw error;
  }
}

export function database(): Promise<Db> {
  return (globalForMongo.__cmsMongoReady ??= openDatabase().catch((error) => {
    globalForMongo.__cmsMongoReady = undefined;
    throw error;
  }));
}

export async function collections() {
  const db = await database();
  return {
    posts: db.collection<PostDoc>("posts"),
    media: db.collection<MediaDoc>("media"),
    settings: db.collection<SettingDoc>("site_settings"),
    sessions: db.collection<SessionDoc>("sessions"),
    loginLimit: db.collection<LoginLimitDoc>("login_limit"),
  };
}
