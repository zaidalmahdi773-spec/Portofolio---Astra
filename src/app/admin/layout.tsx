import Link from "next/link";
import { getUser, isAdmin, loginUrl, adminLoginRequired } from "@/lib/auth";
import { SignOutForm } from "@/components/admin/SignOutForm";
import AdminNav from "./AdminNav";
import type { ReactNode } from "react";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getUser();
  const open = !adminLoginRequired();

  if (!open && !user) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6" dir="ltr">
        <div className="w-full max-w-sm rounded-2xl border border-line bg-ink-900/60 p-8 text-center">
          <h1 className="font-display text-xl font-semibold text-fog-100">Administrator sign-in</h1>
          <p className="mt-2 text-sm text-fog-500">
            This dashboard requires signing in with the owner account.
          </p>
          <a
            href={loginUrl("/admin")}
            className="mt-6 inline-block rounded-xl bg-beam px-6 py-3 text-sm font-bold text-ink-950 hover:brightness-110"
          >
            Sign in
          </a>
        </div>
      </div>
    );
  }

  if (!open && !(await isAdmin())) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6" dir="ltr">
        <div className="w-full max-w-md rounded-2xl border border-red-400/30 bg-red-400/5 p-8 text-center">
          <h1 className="font-display text-xl font-semibold text-fog-100">Not authorized</h1>
          <p className="mt-3 text-sm text-fog-500">
            You are signed in as <code className="text-beam">{user?.email ?? "unknown"}</code>,
            but this account is not configured as the site administrator.
          </p>
          <p className="mt-3 text-sm text-fog-500">
            Have the site owner configure administrator access, then try again.
          </p>
          <SignOutForm returnTo="/admin" />
        </div>
      </div>
    );
  }

  return (
    <div dir="ltr" className="min-h-screen md:grid md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="border-b border-line bg-ink-900/70 md:border-b-0 md:border-e">
        <div className="flex items-center gap-3 px-5 py-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-beam-deep to-violet font-bold text-ink-950">
            A
          </span>
          <div>
            <p className="font-display text-sm font-bold text-fog-100">Studio</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-fog-600">Dashboard</p>
          </div>
        </div>
        <AdminNav />
        <div className="px-5 py-4 text-xs text-fog-600">
          {user ? (
            <>
              <p className="truncate" title={user.email ?? ""}>
                {user.email}
              </p>
              <SignOutForm returnTo="/admin" />
            </>
          ) : (
            <p className="leading-relaxed">Open access — sign-in disabled</p>
          )}
        </div>
      </aside>
      <main className="min-w-0 px-5 py-8 md:px-10 max-md:pb-16">
        <div className="mx-auto max-w-3xl">
          <nav className="mb-6 text-xs text-fog-600 max-md:hidden">
            <Link href="/ar" className="hover:text-beam">View public site ↗</Link>
          </nav>
          {children}
        </div>
      </main>
    </div>
  );
}
