/** R2 helper utilities (server-only). */
import "server-only";
import { env } from "./db";

const ALLOWED = new Map<string, string>([
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
  ["image/gif", "gif"],
  ["image/svg+xml", "svg"],
  ["application/pdf", "pdf"],
]);

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB

export function extAndType(file: File): { ext: string; contentType: string } | null {
  const t = file.type || "";
  return ALLOWED.has(t) ? { ext: ALLOWED.get(t)!, contentType: t } : null;
}

export function checkSize(file: File) {
  return file.size > 0 && file.size <= MAX_BYTES;
}

export function randomId(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(8)))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function putFile(
  file: File,
  folder: "projects" | "achievements" | "profile",
): Promise<string> {
  if (!checkSize(file)) throw new Error("TOO_LARGE");
  const mt = extAndType(file);
  if (!mt) throw new Error("BAD_TYPE");
  const ext =
    mt.ext === "jpg" && file.name.toLowerCase().endsWith(".jpeg") ? "jpeg" : mt.ext;
  const key = `${folder}/${randomId()}.${ext}`;
  await env()
    .FILES.put(key, await file.arrayBuffer(), {
      httpMetadata: { contentType: mt.contentType, cacheControl: "public, max-age=31536000, immutable" },
    });
  return key;
}

export async function deleteFile(key: string): Promise<void> {
  if (!/^(projects|achievements|profile)\/[a-f0-9]{16}\.(png|jpe?g|webp|avif|gif|svg|pdf)$/.test(key)) {
    return; // not an uploaded key — ignore
  }
  await env().FILES.delete(key);
}
