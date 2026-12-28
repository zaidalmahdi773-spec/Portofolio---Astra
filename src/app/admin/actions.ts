"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { first, run, query } from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { deleteFile, randomId } from "@/lib/files";

/** ── authorization guard ────────────────────────────────────────── */
async function guard() {
  if (!(await isAdmin())) throw new Error("UNAUTHORIZED");
}

function flatten(fd: FormData, keys: string[]) {
  const o: Record<string, unknown> = {};
  for (const k of keys) o[k] = fd.get(k);
  return o;
}

const slugify = (s: string) =>
  s
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\u0621-\u064A ]+/g, (m) =>
      m.includes(" ") ? m : "",
    )
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || `p-${randomId()}`;

function revalidatePublic() {
  revalidatePath("/", "layout");
  revalidatePath("/ar", "layout");
  revalidatePath("/en", "layout");
}

function parseLines(v: FormDataEntryValue | null): string[] {
  const s = String(v ?? "");
  return s
    .split(/[\n,]/)
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, 40);
}

function str(v: FormDataEntryValue | null, max = 400): string {
  return String(v ?? "").trim().slice(0, max);
}

/** ── projects ───────────────────────────────────────────────────── */

export async function createProject(fd: FormData) {
  await guard();
  const id = randomId();
  let slug = str(fd.get("slug"), 90) || slugify(str(fd.get("title"), 200));
  const exists = await first(`SELECT 1 AS x FROM projects WHERE slug = ?`, [slug]);
  if (exists) slug = `${slug}-${randomId().slice(0, 4)}`;
  const technologies = JSON.stringify(parseLines(fd.get("technologies")));
  const gallery = JSON.stringify(parseLines(fd.get("gallery")));
  await run(
    `INSERT INTO projects
      (id, slug, title, short_description, full_description, category, technologies,
       cover_image, gallery, project_date, live_url, source_url, featured, published, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      slug,
      str(fd.get("title"), 200),
      str(fd.get("short_description"), 600),
      str(fd.get("full_description"), 15000),
      str(fd.get("category"), 80),
      technologies,
      str(fd.get("cover_image"), 300) || null,
      gallery,
      str(fd.get("project_date"), 10),
      str(fd.get("live_url"), 500) || null,
      str(fd.get("source_url"), 500) || null,
      fd.get("featured") === "on" ? 1 : 0,
      fd.get("published") === "on" || fd.get("published") === "1" ? 1 : 0,
      Number(str(fd.get("sort_order"), 6)) || 0,
    ],
  );
  revalidatePublic();
  redirect("/admin/projects");
}

export async function updateProject(fd: FormData) {
  await guard();
  const id = str(fd.get("id"), 40);
  if (!id) throw new Error("NO_ID");
  let slug = str(fd.get("slug"), 90) || slugify(str(fd.get("title"), 200));
  const exists = await first(`SELECT id FROM projects WHERE slug = ? AND id != ?`, [slug, id]);
  if (exists) slug = `${slug}-${randomId().slice(0, 4)}${id.slice(0, 4)}`;
  await run(
    `UPDATE projects SET
       slug = ?, title = ?, short_description = ?, full_description = ?, category = ?,
       technologies = ?, cover_image = ?, gallery = ?, project_date = ?, live_url = ?,
       source_url = ?, featured = ?, published = ?, sort_order = ?, updated_at = datetime('now')
     WHERE id = ?`,
    [
      slug,
      str(fd.get("title"), 200),
      str(fd.get("short_description"), 600),
      str(fd.get("full_description"), 15000),
      str(fd.get("category"), 80),
      JSON.stringify(parseLines(fd.get("technologies"))),
      str(fd.get("cover_image"), 300) || null,
      JSON.stringify(parseLines(fd.get("gallery"))),
      str(fd.get("project_date"), 10),
      str(fd.get("live_url"), 500) || null,
      str(fd.get("source_url"), 500) || null,
      fd.get("featured") === "on" ? 1 : 0,
      fd.get("published") === "on" || fd.get("published") === "1" ? 1 : 0,
      Number(str(fd.get("sort_order"), 6)) || 0,
      id,
    ],
  );
  revalidatePublic();
  redirect("/admin/projects");
}

export async function setProjectField(
  id: string,
  field: "published" | "featured",
  value: boolean,
) {
  await guard();
  if (field !== "published" && field !== "featured") return;
  await run(`UPDATE projects SET ${field} = ?, updated_at = datetime('now') WHERE id = ?`, [
    value ? 1 : 0,
    id,
  ]);
  revalidatePublic();
}

export async function deleteProject(id: string) {
  await guard();
  const row = await first<{ cover_image: string | null; gallery: string }>(
    `SELECT cover_image, gallery FROM projects WHERE id = ?`,
    [id],
  );
  if (row) {
    if (row.cover_image) await deleteFile(row.cover_image);
    for (const g of JSON.parse(row.gallery || "[]") as string[]) await deleteFile(g);
  }
  await run(`DELETE FROM projects WHERE id = ?`, [id]);
  revalidatePublic();
}

export async function moveProject(id: string, dir: "-1" | "1") {
  await guard();
  await run(
    `UPDATE projects SET sort_order = sort_order + ${dir === "1" ? 1 : -1} WHERE id = ?`,
    [id],
  );
  revalidatePublic();
}

/** ── achievements ───────────────────────────────────────────────── */

export async function createAchievement(fd: FormData) {
  await guard();
  const id = randomId();
  await run(
    `INSERT INTO achievements
      (id, title, description, organization, date, certificate_image, verify_url, published, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      str(fd.get("title"), 250),
      str(fd.get("description"), 3000),
      str(fd.get("organization"), 200),
      str(fd.get("date"), 10),
      str(fd.get("certificate_image"), 300) || null,
      str(fd.get("verify_url"), 500) || null,
      fd.get("published") === "on" || fd.get("published") === "1" ? 1 : 0,
      Number(str(fd.get("sort_order"), 6)) || 0,
    ],
  );
  revalidatePublic();
  redirect("/admin/achievements");
}

export async function updateAchievement(fd: FormData) {
  await guard();
  const id = str(fd.get("id"), 40);
  if (!id) throw new Error("NO_ID");
  await run(
    `UPDATE achievements SET
       title = ?, description = ?, organization = ?, date = ?, certificate_image = ?,
       verify_url = ?, published = ?, sort_order = ?
     WHERE id = ?`,
    [
      str(fd.get("title"), 250),
      str(fd.get("description"), 3000),
      str(fd.get("organization"), 200),
      str(fd.get("date"), 10),
      str(fd.get("certificate_image"), 300) || null,
      str(fd.get("verify_url"), 500) || null,
      fd.get("published") === "on" || fd.get("published") === "1" ? 1 : 0,
      Number(str(fd.get("sort_order"), 6)) || 0,
      id,
    ],
  );
  revalidatePublic();
  redirect("/admin/achievements");
}

export async function setAchievementField(id: string, value: boolean) {
  await guard();
  await run(`UPDATE achievements SET published = ? WHERE id = ?`, [value ? 1 : 0, id]);
  revalidatePublic();
}

export async function deleteAchievement(id: string) {
  await guard();
  const row = await first<{ certificate_image: string | null }>(
    `SELECT certificate_image FROM achievements WHERE id = ?`,
    [id],
  );
  if (row?.certificate_image) await deleteFile(row.certificate_image);
  await run(`DELETE FROM achievements WHERE id = ?`, [id]);
  revalidatePublic();
}

/** ── settings ───────────────────────────────────────────────────── */

export async function saveSettings(fd: FormData) {
  await guard();
  await run(
    `UPDATE settings SET
       site_name = ?, name = ?, job_title = ?, bio = ?, profile_image = ?,
       skills = ?, interests = ?, contact_email = ?, location = ?, socials = ?,
       default_language = ?, updated_at = datetime('now')
     WHERE id = 1`,
    [
      str(fd.get("site_name"), 120),
      str(fd.get("name"), 120),
      str(fd.get("job_title"), 200),
      str(fd.get("bio"), 8000),
      str(fd.get("profile_image"), 300) || null,
      JSON.stringify(parseLines(fd.get("skills"))),
      JSON.stringify(parseLines(fd.get("interests"))),
      str(fd.get("contact_email"), 200),
      str(fd.get("location"), 200),
      JSON.stringify(
        parseLines(fd.get("socials")).slice(0, 12).map((entry) => {
          const [label, ...rest] = entry.split("|");
          const url = rest.join("|").trim();
          const finalUrl = /^https?:\/\//.test(url) ? url : `https://${url}`;
          return { label: (label || finalUrl.replace(/^https?:\/\//, "").split("/")[0]).trim(), url: finalUrl };
        }),
      ),
      String(fd.get("default_language")) === "en" ? "en" : "ar",
    ],
  );
  revalidatePublic();
  redirect("/admin/settings");
}

/** ── messages ───────────────────────────────────────────────────── */

export async function markMessageRead(id: number) {
  await guard();
  await run(`UPDATE messages SET read = 1 WHERE id = ?`, [id]);
}

export async function deleteMessage(id: number) {
  await guard();
  await run(`DELETE FROM messages WHERE id = ?`, [id]);
  revalidatePath("/admin/messages");
}

