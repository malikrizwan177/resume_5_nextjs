import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getPortfolioContent } from "@/lib/content-service";
import { connectMongo, hasMongoUri } from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";

async function getMessageCount() {
  if (!hasMongoUri()) return null;

  try {
    await connectMongo();
    return ContactMessageModel.countDocuments();
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  const session = await requireAdmin();
  const content = await getPortfolioContent();
  const messageCount = await getMessageCount();

  const stats = [
    { label: "Projects", value: content.projects.length },
    { label: "Skills", value: content.skills.length },
    { label: "Testimonials", value: content.testimonials.length },
    { label: "Messages", value: messageCount ?? "Mongo pending" },
  ];

  return (
    <main className="min-h-screen bg-primary-dark px-6 py-8 text-white lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <Link href="/" className="flex text-3xl font-semibold text-secondary">
              PORT<span className="text-white">folio</span>
            </Link>
            <h1 className="mt-6 text-4xl font-semibold">Dashboard</h1>
            <p className="mt-2 text-white/70">Signed in as {session.email}</p>
          </div>
          <form action="/api/auth/logout" method="post">
            <button className="rounded-full border border-white/20 px-6 py-2 hover:border-secondary">
              Logout
            </button>
          </form>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-lg border border-white/10 bg-primary p-6">
              <p className="text-sm text-white/60">{stat.label}</p>
              <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Link
            href="/dashboard/content"
            className="rounded-lg border border-secondary/60 bg-primary p-6 hover:border-secondary"
          >
            <p className="text-2xl font-semibold">Edit Frontend Content</p>
            <p className="mt-3 text-white/70">
              Update hero, services, skills, experience, projects, testimonials, and contact
              content from one structured form.
            </p>
          </Link>
          <div className="rounded-lg border border-white/10 bg-primary p-6">
            <p className="text-2xl font-semibold">MongoDB Status</p>
            <p className="mt-3 text-white/70">
              {hasMongoUri()
                ? "MONGODB_URI is configured. Content and messages will use MongoDB."
                : "Waiting for your MongoDB access link. Static defaults are active for now."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
