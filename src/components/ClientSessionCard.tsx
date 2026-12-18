"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

interface ApiCheckResult {
  status: number;
  body: unknown;
}

export function ClientSessionCard() {
  const { data: session, status } = useSession();
  const [apiResult, setApiResult] = useState<ApiCheckResult | null>(null);
  const [checkingApi, setCheckingApi] = useState(false);

  async function handleCheckApi() {
    setCheckingApi(true);
    try {
      const response = await fetch("/api/session-check", { cache: "no-store" });
      const body = await response.json();
      setApiResult({ status: response.status, body });
    } catch (error) {
      setApiResult({
        status: 500,
        body: {
          error: error instanceof Error ? error.message : "Request failed",
        },
      });
    } finally {
      setCheckingApi(false);
    }
  }

  return (
    <section className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
              Client-Side Hook
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              useSession() State
            </h2>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 font-mono text-xs font-medium ring-1 ${
              status === "authenticated"
                ? "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30"
                : status === "loading"
                  ? "bg-slate-800 text-slate-300 ring-slate-700"
                  : "bg-amber-500/10 text-amber-300 ring-amber-500/30"
            }`}
          >
            status: &quot;{status}&quot;
          </span>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          Provided globally via{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-200">
            &lt;SessionProvider&gt;
          </code>{" "}
          and hydrated in the browser from{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-200">
            /api/auth/session
          </code>
          .
        </p>

        <pre className="mt-4 max-h-60 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
          {JSON.stringify(session ?? null, null, 2)}
        </pre>

        {apiResult && (
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">
                GET /api/session-check
              </span>
              <span
                className={`rounded px-2 py-0.5 font-mono font-semibold ${
                  apiResult.status === 200
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-rose-500/15 text-rose-300"
                }`}
              >
                HTTP {apiResult.status}
              </span>
            </div>
            <pre className="mt-2 max-h-40 overflow-auto font-mono text-xs text-slate-300">
              {JSON.stringify(apiResult.body, null, 2)}
            </pre>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheckApi}
          disabled={checkingApi}
          className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20 disabled:opacity-50"
        >
          {checkingApi ? "Checking API..." : "Test /api/session-check"}
        </button>

        {status === "authenticated" ? (
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20"
          >
            Sign out
          </button>
        ) : (
          <Link
            href="/login"
            className="rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Go to /login
          </Link>
        )}
      </div>
    </section>
  );
}
