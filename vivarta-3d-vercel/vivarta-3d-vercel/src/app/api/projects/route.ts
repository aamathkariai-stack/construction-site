import { NextResponse } from "next/server";
import { DEMO_PROJECTS, prisma } from "@/lib/db";

export async function GET() {
  if (prisma) {
    try {
      const dbProjects = await prisma.project.findMany({
        where: { publishingStatus: "APPROVED_PUBLISHED", visibility: "PUBLIC" },
        include: { milestones: true, assets: true },
      });
      if (dbProjects.length > 0) {
        return NextResponse.json({ source: "postgresql", projects: dbProjects });
      }
    } catch {
      // Fall back to demo dataset if DB tables are not yet migrated
    }
  }
  return NextResponse.json({ source: "demo", projects: DEMO_PROJECTS });
}
