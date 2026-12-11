import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Save a contact form message
export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (name.length < 2 || name.length > 60 || !EMAIL_RE.test(email) || email.length > 200 || message.length < 20 || message.length > 2000) {
      return NextResponse.json({ success: false, message: "Please check the form fields" }, { status: 400 });
    }

    const saved = await prisma.contactMessage.create({ data: { name, email, message } });
    return NextResponse.json({ success: true, id: saved.id });
  } catch (error: any) {
    console.error("Contact save failed:", error?.message);
    return NextResponse.json({ success: false, message: "Couldn't save the message" }, { status: 500 });
  }
};

// Mark a saved message as emailed once Web3Forms accepted it
export const PATCH = async (request: NextRequest) => {
  try {
    const { id } = await request.json();
    if (typeof id !== "string" || id.length > 40) {
      return NextResponse.json({ success: false }, { status: 400 });
    }
    await prisma.contactMessage.updateMany({ where: { id }, data: { emailed: true } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message }, { status: 500 });
  }
};
