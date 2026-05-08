import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  const params = await searchParams;

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-primary-dark px-6 py-12 text-white">
      <form
        action="/api/auth/login"
        method="post"
        className="w-full max-w-md rounded-lg border border-white/10 bg-primary p-8 shadow-2xl"
      >
        <Link href="/" className="flex text-3xl font-semibold text-secondary">
          PORT<span className="text-white">folio</span>
        </Link>
        <h1 className="mt-8 text-3xl font-semibold">Admin Login</h1>
        <p className="mt-3 text-sm text-white/70">
          Use the private credentials configured in your environment variables.
        </p>

        {params.error ? (
          <p className="mt-6 rounded-md border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            Invalid credentials or auth is not configured yet.
          </p>
        ) : null}

        <label className="mt-8 block" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-md border border-white/10 text-white"
        />

        <label className="mt-5 block" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="w-full rounded-md border border-white/10 text-white"
        />

        <button
          type="submit"
          className="mt-8 w-full rounded-full px-8 py-3 font-medium background-gradient"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
