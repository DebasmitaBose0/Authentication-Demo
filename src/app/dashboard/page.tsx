import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { ClientSessionCard } from "@/components/ClientSessionCard";
import { SignOutButton } from "@/components/SignOutButton";
import { authOptions } from "@/lib/auth";

async function DashboardContent() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=/dashboard");
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-emerald-500/30 bg-slate-900/70 p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
              Protected Route · Verified by Proxy + getServerSession()
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
              Welcome, {session.user.name}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              You are authenticated with{" "}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-200">
                {session.user.provider}
              </code>{" "}
              as <span className="text-emerald-300">{session.user.role}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Back to Overview
            </Link>
            <SignOutButton label="Sign out of session" />
          </div>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <dt className="font-mono text-xs text-slate-400">User ID</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-white">
              {session.user.id}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <dt className="font-mono text-xs text-slate-400">Email</dt>
            <dd className="mt-1 truncate font-mono text-sm font-semibold text-white">
              {session.user.email}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <dt className="font-mono text-xs text-slate-400">Role</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-emerald-300">
              {session.user.role}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
            <dt className="font-mono text-xs text-slate-400">Provider</dt>
            <dd className="mt-1 font-mono text-sm font-semibold text-sky-300">
              {session.user.provider}
            </dd>
          </div>
        </dl>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            Server-Verified Session Payload
          </p>
          <h2 className="mt-1 text-lg font-semibold text-white">
            getServerSession(authOptions)
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Decoded on the server before this dashboard component streamed to
            the browser.
          </p>
          <pre className="mt-4 max-h-72 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
            {JSON.stringify(session, null, 2)}
          </pre>
        </section>

        <ClientSessionCard />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-sm text-slate-400">
            Verifying your server session...
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
