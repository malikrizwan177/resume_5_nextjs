import { NextResponse } from "next/server";
import { createSession, verifyAdminPassword } from "@/lib/auth";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");

  const valid = await verifyAdminPassword(email, password);

  if (!valid) {
    return NextResponse.redirect(new URL("/login?error=1", request.url), {
      status: 303,
    });
  }

  await createSession(email);
  return NextResponse.redirect(new URL("/dashboard", request.url), {
    status: 303,
  });
}
