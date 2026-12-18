import { Suspense } from "react";
import Link from "next/link";
import { ClientSessionCard } from "@/components/ClientSessionCard";
import { ServerSessionCard } from "@/components/ServerSessionCard";
import { oauthStatus } from "@/lib/auth";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 space-y-8">
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
              Next.js App Router + NextAuth.js (JWT Sessions)
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Complete Authentication &amp; Session Flow
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Inspect live client-side and server-side NextAuth sessions side by
              side, sign in via our custom{" "}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-emerald-300">
                /login
              </code>{" "}
              page, and verify protected route and API access.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Open Login Page
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Protected Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="font-mono text-xs text-emerald-400">
              src/lib/auth.ts
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Central NextAuth Config
            </p>
            <p className="mt-1 text-xs text-slate-400">
              JWT strategy, custom{" "}
              <code className="text-slate-200">/login</code> page, and{" "}
              <code className="text-slate-200">jwt</code> /{" "}
              <code className="text-slate-200">session</code> callbacks.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="font-mono text-xs text-sky-400">Providers Setup</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Credentials + OAuth Ready
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Credentials: <span className="text-emerald-300">Active</span> ·
              GitHub:{" "}
              <span
                className={
                  oauthStatus.github ? "text-emerald-300" : "text-slate-400"
                }
              >
                {oauthStatus.github ? "Active" : "Env ready"}
              </span>{" "}
              · Google:{" "}
              <span
                className={
                  oauthStatus.google ? "text-emerald-300" : "text-slate-400"
                }
              >
                {oauthStatus.google ? "Active" : "Env ready"}
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="font-mono text-xs text-violet-400">src/proxy.ts</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Route Protection
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Guards <code className="text-slate-200">/dashboard</code> via{" "}
              <code className="text-slate-200">getToken()</code> before render.
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <ClientSessionCard />

        <Suspense
          fallback={
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-400">
              Loading server session...
            </div>
          }
        >
          <ServerSessionCard />
        </Suspense>
      </div>
    </div>
  );
}
