import { NextRequest, NextResponse } from "next/server";
import { run } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  let body: { name?: string; email?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "BAD_JSON" }, { status: 400 });
  }
  const name = (body.name ?? "").toString().trim().slice(0, 120);
  const email = (body.email ?? "").toString().trim().slice(0, 200);
  const message = (body.message ?? "").toString().trim().slice(0, 4000);

  if (!name || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ error: "INVALID" }, { status: 400 });
  }

  await run(`INSERT INTO messages (name, email, message) VALUES (?, ?, ?)`, [
    name,
    email,
    message,
  ]);
  return NextResponse.json({ ok: true });
}
