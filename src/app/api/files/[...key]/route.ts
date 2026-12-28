import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/db";

const CT: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  svg: "image/svg+xml",
  pdf: "application/pdf",
};

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ key: string[] }> },
) {
  const { key } = await ctx.params;
  const fullKey = decodeURIComponent(key.join("/"));
  if (!/^(projects|achievements|profile)\/[a-f0-9]{16}\.(png|jpe?g|webp|avif|gif|svg|pdf)$/.test(fullKey)) {
    return new NextResponse("Not found", { status: 404 });
  }
  const obj = await env().FILES.get(fullKey);
  if (!obj) return new NextResponse("Not found", { status: 404 });
  const ext = fullKey.split(".").pop() ?? "";
  return new NextResponse(obj.body, {
    headers: {
      "Content-Type": CT[ext] ?? "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Length": String(obj.size),
    },
  });
}
