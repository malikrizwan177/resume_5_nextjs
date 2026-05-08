"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { savePortfolioContent } from "@/lib/content-service";
import { portfolioContentSchema } from "@/lib/validations/portfolio-content";

export async function updatePortfolioContent(formData: FormData) {
  await requireAdmin();

  const raw = String(formData.get("content") ?? "");
  const parsedJson = JSON.parse(raw) as unknown;
  const content = portfolioContentSchema.parse(parsedJson);

  await savePortfolioContent(content);
  revalidatePath("/");
  revalidatePath("/dashboard");
  redirect("/dashboard/content?saved=1");
}
