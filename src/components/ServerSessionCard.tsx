import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function ServerSessionCard() {
  const session = await getServerSession(authOptions);

  return (
    <section className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
              Server Component
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              getServerSession(authOptions)
            </h2>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 font-mono text-xs font-medium ring-1 ${
              session
                ? "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30"
                : "bg-amber-500/10 text-amber-300 ring-amber-500/30"
            }`}
          >
            {session ? "session active" : "session null"}
          </span>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          Executed securely on the server inside a Next.js{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-200">
            &lt;Suspense&gt;
          </code>{" "}
          boundary by decrypting the HTTP-only JWT session cookie.
        </p>

        <pre className="mt-4 max-h-60 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
          {JSON.stringify(session ?? null, null, 2)}
        </pre>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link
          href="/dashboard"
          className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
        >
          Visit Protected /dashboard
        </Link>
        <a
          href="/api/auth/providers"
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
        >
          Inspect /api/auth/providers
        </a>
      </div>
    </section>
  );
}
