import { Binary } from "mongodb";
import { collections } from "@/lib/cms/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[a-f0-9-]{36}$/.test(id)) return new Response(null, { status: 404 });
  const { media } = await collections();
  const row = await media.findOne({ _id: id }, { projection: { image: 1 } });
  if (!row) return new Response(null, { status: 404 });
  const bytes =
    row.image instanceof Binary
      ? new Uint8Array(row.image.buffer)
      : new Uint8Array(row.image);
  return new Response(bytes, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
