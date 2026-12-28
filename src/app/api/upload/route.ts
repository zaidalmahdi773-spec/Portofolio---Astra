import { NextRequest, NextResponse } from "next/server";
import { putFile, checkSize } from "@/lib/files";
import { isAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 403 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "BAD_FORM" }, { status: 400 });
  }
  const file = form.get("file");
  const folderRaw = String(form.get("folder") ?? "");
  const folder = folderRaw === "achievements" || folderRaw === "profile" ? folderRaw : "projects";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "NO_FILE" }, { status: 400 });
  }
  if (!checkSize(file)) {
    return NextResponse.json({ error: "TOO_LARGE" }, { status: 413 });
  }
  try {
    const key = await putFile(file, folder);
    return NextResponse.json({ ok: true, key });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "UNKNOWN";
    const status = msg === "TOO_LARGE" ? 413 : msg === "BAD_TYPE" ? 415 : 500;
    return NextResponse.json({ error: msg }, { status });
  }
}
