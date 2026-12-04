import { randomUUID } from "node:crypto";
import { Binary } from "mongodb";
import sharp from "sharp";
import { isEditor } from "@/lib/cms/auth";
import { collections } from "@/lib/cms/db";

const maxBytes = 5 * 1024 * 1024;
const error = (message: string, status: number) =>
  Response.json({ error: message }, { status });
// Some browsers send the literal "null" as the origin; treat it as not ours.
function fromEditor(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function GET() {
  if (!(await isEditor())) return error("Sign in to view media.", 401);
  const { media } = await collections();
  const rows = await media
    .find({}, { projection: { _id: 1, name: 1 } })
    .sort({ createdAt: -1 })
    .toArray();
  return Response.json(
    rows.map((row) => ({
      id: row._id,
      src: "/media/" + row._id,
      name: row.name,
    })),
    {
      headers: { "Cache-Control": "private, no-store" },
    },
  );
}

export async function DELETE(request: Request) {
  if (!(await isEditor())) return error("Sign in to manage media.", 401);
  if (!fromEditor(request))
    return error("Use the editor to delete media.", 403);
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^[a-f0-9-]{36}$/.test(id)) return error("Invalid image ID.", 400);
  const { media, posts } = await collections();
  // Refuse to delete an image that a post still shows (body, featured or header image).
  const src = "/media/" + id;
  const inBody = new RegExp(src + "(?![a-f0-9-])");
  const users = await posts
    .find(
      {
        deleted: { $ne: true },
        $or: [
          { "draft.body": inBody },
          { "live.body": inBody },
          { "draft.card.src": src },
          { "live.card.src": src },
          { "draft.heroSrc": src },
          { "live.heroSrc": src },
        ],
      },
      { projection: { "draft.title": 1 } },
    )
    .toArray();
  if (users.length) {
    const titles = users
      .map((post) => `“${post.draft.title || "Untitled post"}”`)
      .join(", ");
    return error(
      `This image is used in ${titles}. Remove it from ${users.length > 1 ? "those posts" : "that post"} first.`,
      409,
    );
  }
  await media.deleteOne({ _id: id });
  return Response.json({ deleted: id });
}

export async function POST(request: Request) {
  if (!(await isEditor())) return error("Sign in to upload.", 401);
  if (!fromEditor(request)) return error("Use the editor to upload.", 403);
  if (Number(request.headers.get("content-length")) > maxBytes)
    return error("Choose an image under 5 MB.", 413);
  const reader = request.body?.getReader();
  if (!reader) return error("Choose an image.", 400);
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > maxBytes) {
      await reader.cancel();
      return error("Choose an image under 5 MB.", 413);
    }
    chunks.push(value);
  }
  let encoded: Buffer;
  try {
    const image = sharp(Buffer.concat(chunks), {
      limitInputPixels: 32_000_000,
    });
    const { format } = await image.metadata();
    if (!format || !["jpeg", "png", "webp", "avif", "heif"].includes(format))
      throw Error();
    encoded = await image
      .rotate()
      .resize({
        width: 2400,
        height: 2400,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 84 })
      .toBuffer();
  } catch {
    return error(
      "Choose a valid JPEG, PNG, WebP or AVIF image up to 32 megapixels.",
      400,
    );
  }
  const id = randomUUID();
  const name =
    new URL(request.url).searchParams.get("name")?.slice(0, 180) || "Image";
  const { media } = await collections();
  await media.insertOne({
    _id: id,
    name,
    image: new Binary(encoded),
    createdAt: Date.now(),
  });
  return Response.json({ src: "/media/" + id, name }, { status: 201 });
}
