import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, company, enquiryType, message, projectId } = body;

    if (!name || !phone || !email) {
      return NextResponse.json({ error: "Name, phone, and email are required." }, { status: 400 });
    }

    const referenceId = `ENQ-${Math.floor(10000 + Math.random() * 90000)}`;

    if (prisma) {
      await prisma.enquiry.create({
        data: {
          name,
          phone,
          email,
          company: company || null,
          enquiryType: enquiryType || "General",
          message: message || "",
          projectId: projectId || null,
        },
      });
    }

    return NextResponse.json({ success: true, referenceId }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save enquiry." }, { status: 500 });
  }
}
