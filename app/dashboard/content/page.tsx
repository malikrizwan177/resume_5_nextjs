import Link from "next/link";
import { ContentManager } from "@/components/dashboard/content-manager";
import { requireAdmin } from "@/lib/auth";
import { getPortfolioContent } from "@/lib/content-service";

export default async function DashboardContentPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const content = await getPortfolioContent();
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-primary-dark px-6 py-8 text-white lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link href="/dashboard" className="text-secondary hover:text-white">
          Back to dashboard
        </Link>
        <div className="mt-6">
          <ContentManager initialContent={content} saved={params.saved === "1"} />
        </div>
      </div>
    </main>
  );
}
