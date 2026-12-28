/**
 * App-level auth seam. Sign in with Freebuff via @freebuff/auth;
 * the site administrator is identified by the ADMIN_EMAIL deployment
 * secret (server-only), or ADMIN_SUBS for stable user IDs.
 */
import { freebuff } from "./freebuff";
import type { AuthUser } from "./auth-types";
import { getCloudflareContext } from "@opennextjs/cloudflare";

function bindingEnv(): Record<string, string | undefined> {
  try {
    const e = getCloudflareContext().env as Record<string, string | undefined>;
    return e ?? {};
  } catch {
    return {};
  }
}

function adminEmails(): string[] {
  const env = bindingEnv();
  const list = (env.ADMIN_EMAIL ?? process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return list;
}

function adminSubs(): string[] {
  const env = bindingEnv();
  return (env.ADMIN_SUBS ?? process.env.ADMIN_SUBS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * The dashboard is open by default (single-owner local use). Set
 * ADMIN_REQUIRE_LOGIN=1 to require the Freebuff sign-in + ADMIN_EMAIL check again.
 */
export function adminLoginRequired(): boolean {
  const env = bindingEnv();
  return (env.ADMIN_REQUIRE_LOGIN ?? process.env.ADMIN_REQUIRE_LOGIN ?? "") === "1";
}

export async function getUser(): Promise<AuthUser | null> {
  const user = await freebuff.getUser();
  if (!user) return null;
  return { id: user.sub, email: user.email ?? null, name: user.name ?? null };
}

export async function isAdmin(): Promise<boolean> {
  if (!adminLoginRequired()) return true;
  const user = await freebuff.getUser();
  if (!user) return false;
  const emails = adminEmails();
  if (user.email && user.email.toLowerCase() && emails.includes(user.email.toLowerCase())) {
    return true;
  }
  const subs = adminSubs();
  return subs.length > 0 && subs.includes(user.sub);
}

export function loginUrl(returnTo?: string): string {
  const rt = returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/admin";
  return `/auth/freebuff/signin?returnTo=${encodeURIComponent(rt)}`;
}

/** Sign-out is a POST form — never render a sign-out as a bare link (see SignOutForm). */
export function logoutUrl(returnTo?: string): string {
  void returnTo;
  return "/auth/freebuff/signout";
}
