/**
 * Thin typed helpers over the D1 binding.
 * All functions assume they are called inside the Workers runtime
 * (server components, server actions, route handlers).
 */
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { Bindings } from "./env";

type Row = Record<string, unknown>;

export function env(): Bindings {
  return getCloudflareContext().env as unknown as Bindings;
}

export async function query<T = Row>(
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  const { results } = await env().DB.prepare(sql).bind(...params).all<T>();
  return (results ?? []) as T[];
}

export async function first<T = Row>(
  sql: string,
  params: unknown[] = [],
): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

export async function run(sql: string, params: unknown[] = []): Promise<void> {
  await env().DB.prepare(sql).bind(...params).run();
}
