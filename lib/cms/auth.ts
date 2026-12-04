import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { collections } from "./db";

const cookieName = "ar_editor";
const digest = (value: string) => createHash("sha256").update(value).digest();
const sessionKey = (token: string) =>
  digest(
    token +
      ":" +
      (process.env.CMS_ADMIN_EMAIL ?? "") +
      ":" +
      process.env.CMS_ADMIN_PASSWORD,
  ).toString("hex");

// Counts sign-in attempts per visitor. Prefers the address the host's proxy sets
// (x-real-ip, or the last x-forwarded-for entry) over values a client can prepend.
async function visitorKey() {
  const list = await headers();
  const forwarded = list.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const address = list.get("x-real-ip")?.trim() || forwarded || "unknown";
  return digest("login:" + address).toString("hex");
}

export async function isEditor() {
  const token = (await cookies()).get(cookieName)?.value;
  if (
    !process.env.CMS_ADMIN_EMAIL?.trim() ||
    !process.env.CMS_ADMIN_PASSWORD ||
    !token ||
    !/^[a-f0-9]{64}$/.test(token)
  )
    return false;
  const { sessions } = await collections();
  const doc = await sessions.findOne(
    { _id: sessionKey(token), expires: { $gt: new Date() } },
    { projection: { _id: 1 } },
  );
  return Boolean(doc);
}

export async function requireEditor() {
  if (!(await isEditor())) redirect("/admin/login");
}

export async function signIn(email: string, password: string) {
  const configuredEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
  const configuredPassword = process.env.CMS_ADMIN_PASSWORD;
  if (!configuredEmail || !configuredPassword || configuredPassword.length < 16)
    return "Set CMS_ADMIN_EMAIL and an editor password of at least 16 characters on the server.";
  const { loginLimit, sessions } = await collections();
  const now = Date.now();
  const visitor = await visitorKey();
  const limitDoc = await loginLimit.findOneAndUpdate(
    { _id: visitor },
    [
      {
        $set: {
          attempts: {
            $cond: [
              { $lte: [{ $ifNull: ["$expires", 0] }, now] },
              1,
              { $add: [{ $ifNull: ["$attempts", 0] }, 1] },
            ],
          },
          expires: {
            $cond: [
              { $lte: [{ $ifNull: ["$expires", 0] }, now] },
              now + 300_000,
              "$expires",
            ],
          },
          expireAt: new Date(now + 600_000),
        },
      },
    ],
    { upsert: true, returnDocument: "after" },
  );
  if (Number(limitDoc?.attempts ?? 0) > 12)
    return "Too many attempts. Try again in five minutes.";
  const normalizedEmail = email.trim().toLowerCase();
  const emailValid = timingSafeEqual(
    digest(normalizedEmail),
    digest(configuredEmail),
  );
  const passwordValid = timingSafeEqual(
    digest(password),
    digest(configuredPassword),
  );
  if (!emailValid || !passwordValid)
    return "Check your email and password and try again.";
  const token = randomBytes(32).toString("hex");
  const lifetime = 60 * 60 * 8;
  await Promise.all([
    loginLimit.deleteOne({ _id: visitor }),
    sessions.deleteMany({ expires: { $lte: new Date(now) } }),
    sessions.insertOne({
      _id: sessionKey(token),
      expires: new Date(now + lifetime * 1000),
    }),
  ]);
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: lifetime,
  });
  return null;
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) {
    const { sessions } = await collections();
    await sessions.deleteOne({ _id: sessionKey(token) });
  }
  jar.delete(cookieName);
}
