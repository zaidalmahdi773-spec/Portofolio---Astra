/**
 * Read-side data access. Server-only (imports the D1 binding).
 */
import "server-only";
import { first, query } from "./db";
import type { Achievement, Message, Project, Setting } from "./types";

function parseJson<T>(v: unknown, fallback: T): T {
  if (typeof v !== "string" || !v) return fallback;
  try {
    const parsed = JSON.parse(v);
    return (parsed ?? fallback) as T;
  } catch {
    return fallback;
  }
}

type Raw = Record<string, unknown>;

function toProject(r: Raw): Project {
  return {
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    shortDescription: String(r.short_description ?? ""),
    fullDescription: String(r.full_description ?? ""),
    category: String(r.category ?? ""),
    technologies: parseJson<string[]>(r.technologies, []),
    coverImage: (r.cover_image as string) || null,
    gallery: parseJson<string[]>(r.gallery, []),
    projectDate: String(r.project_date ?? ""),
    liveUrl: (r.live_url as string) || null,
    sourceUrl: (r.source_url as string) || null,
    featured: Number(r.featured) === 1,
    published: Number(r.published) === 1,
    sortOrder: Number(r.sort_order ?? 0),
    createdAt: String(r.created_at ?? ""),
    updatedAt: String(r.updated_at ?? ""),
  };
}

export async function getPublishedProjects(): Promise<Project[]> {
  const rows = await query(
    `SELECT * FROM projects WHERE published = 1 ORDER BY sort_order, datetime(created_at) DESC`,
  );
  return rows.map(toProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const r = await first(
    `SELECT * FROM projects WHERE slug = ? AND published = 1 LIMIT 1`,
    [slug],
  );
  return r ? toProject(r) : null;
}

export async function getAllProjects(): Promise<Project[]> {
  const rows = await query(
    `SELECT * FROM projects ORDER BY sort_order, datetime(created_at) DESC`,
  );
  return rows.map(toProject);
}

export async function getProjectById(id: string): Promise<Project | null> {
  const r = await first(`SELECT * FROM projects WHERE id = ? LIMIT 1`, [id]);
  return r ? toProject(r) : null;
}

function toAchievement(r: Raw): Achievement {
  return {
    id: String(r.id),
    title: String(r.title),
    description: String(r.description ?? ""),
    organization: String(r.organization ?? ""),
    date: String(r.date ?? ""),
    certificateImage: (r.certificate_image as string) || null,
    verifyUrl: (r.verify_url as string) || null,
    published: Number(r.published) === 1,
    sortOrder: Number(r.sort_order ?? 0),
    createdAt: String(r.created_at ?? ""),
  };
}

export async function getPublishedAchievements(): Promise<Achievement[]> {
  const rows = await query(
    `SELECT * FROM achievements WHERE published = 1 ORDER BY datetime(date) DESC`,
  );
  return rows.map(toAchievement);
}

export async function getAllAchievements(): Promise<Achievement[]> {
  const rows = await query(
    `SELECT * FROM achievements ORDER BY datetime(date) DESC`,
  );
  return rows.map(toAchievement);
}

export async function getAchievementById(id: string): Promise<Achievement | null> {
  const r = await first(`SELECT * FROM achievements WHERE id = ? LIMIT 1`, [id]);
  return r ? toAchievement(r) : null;
}

export async function getSettings(): Promise<Setting> {
  const r = await first(`SELECT * FROM settings WHERE id = 1`);
  if (!r) {
    return {
      siteName: "Portfolio",
      name: "Owner",
      jobTitle: "",
      bio: "",
      profileImage: null,
      skills: [],
      interests: [],
      contactEmail: "",
      location: "",
      socials: [],
      defaultLanguage: "ar",
    };
  }
  return {
    siteName: String(r.site_name ?? "Portfolio"),
    name: String(r.name ?? "Owner"),
    jobTitle: String(r.job_title ?? ""),
    bio: String(r.bio ?? ""),
    profileImage: (r.profile_image as string) || null,
    skills: parseJson<string[]>(r.skills, []),
    interests: parseJson<string[]>(r.interests, []),
    contactEmail: String(r.contact_email ?? ""),
    location: String(r.location ?? ""),
    socials: parseJson<{ label: string; url: string }[]>(r.socials, []),
    defaultLanguage: r.default_language === "en" ? "en" : "ar",
  };
}

export async function getMessages(): Promise<Message[]> {
  const rows = await query(
    `SELECT * FROM messages ORDER BY datetime(created_at) DESC LIMIT 200`,
  );
  return rows.map((r): Message => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    message: String(r.message),
    read: Number(r.read) === 1,
    createdAt: String(r.created_at ?? ""),
  }));
}

export async function getStats() {
  const counts = await first<{
    projects: number;
    published_projects: number;
    achievements: number;
    messages: number;
  }>(`SELECT
    (SELECT COUNT(*) FROM projects) AS projects,
    (SELECT COUNT(*) FROM projects WHERE published=1) AS published_projects,
    (SELECT COUNT(*) FROM achievements) AS achievements,
    (SELECT COUNT(*) FROM messages) AS messages`);
  return {
    projects: Number(counts?.projects ?? 0),
    publishedProjects: Number(counts?.published_projects ?? 0),
    achievements: Number(counts?.achievements ?? 0),
    messages: Number(counts?.messages ?? 0),
  };
}
