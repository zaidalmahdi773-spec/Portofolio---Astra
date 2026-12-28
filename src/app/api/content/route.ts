import { NextResponse } from "next/server";
import {
  getPublishedProjects,
  getPublishedAchievements,
  getSettings,
} from "@/lib/content";

export const dynamic = "force-dynamic";

/** Public read-only content feed for the standalone index.html site. */
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
};

export async function GET(req: Request) {
  const origin = new URL(req.url).origin;
  const [settings, projects, achievements] = await Promise.all([
    getSettings(),
    getPublishedProjects(),
    getPublishedAchievements(),
  ]);

  const fileUrl = (key: string | null) => (key ? `${origin}/api/files/${key}` : null);

  return NextResponse.json(
    {
      settings: { ...settings, profileImage: fileUrl(settings.profileImage) },
      projects: projects.map((p) => ({
        ...p,
        coverImage: fileUrl(p.coverImage),
        gallery: p.gallery.map((k) => fileUrl(k)),
      })),
      achievements: achievements.map((a) => ({
        ...a,
        certificateImage: fileUrl(a.certificateImage),
      })),
    },
    { headers: { ...CORS, "Cache-Control": "no-store" } },
  );
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}
