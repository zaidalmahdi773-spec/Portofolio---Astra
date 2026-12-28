import { createFreebuffNext } from "@freebuff/auth/next";

/**
 * FREEBUFF_CLIENT_ID / FREEBUFF_ISSUER / APP_ORIGIN are public configuration,
 * injected on deploy by Freebuff Sites; .env carries the development client.
 *  — baseUrl must be the canonical origin, never derived from a request.
 */
const clientId = process.env.FREEBUFF_CLIENT_ID ?? "";
const issuer = process.env.FREEBUFF_ISSUER || undefined;
const baseUrl = process.env.APP_ORIGIN ?? "http://localhost:8787";

export const freebuff = createFreebuffNext({
  clientId:
    clientId ||
    // fail loudly, but only when auth is actually used
    ("" as string),
  baseUrl,
  ...(issuer ? { issuer } : {}),
  ...(baseUrl.startsWith("http://localhost") ? { allowInsecureLocalhost: true } : {}),
});
