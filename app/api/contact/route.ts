import { NextResponse } from "next/server";
import { z } from "zod";
import { connectMongo, hasMongoUri } from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";

const contactSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  budget: z.coerce.number().min(1).max(1_000_000),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
  }

  if (!hasMongoUri()) {
    return NextResponse.json(
      { error: "Contact storage is waiting for MongoDB configuration." },
      { status: 503 },
    );
  }

  try {
    await connectMongo();
    await ContactMessageModel.create(parsed.data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact message", error);
    return NextResponse.json({ error: "Unable to save your message." }, { status: 500 });
  }
}
