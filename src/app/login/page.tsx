import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";
import { oauthStatus } from "@/lib/auth";
import { DEMO_ACCOUNT_HINTS } from "@/lib/users";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 text-sm text-slate-400">
                Loading sign-in form...
              </div>
            }
          >
            <LoginForm
              oauthStatus={oauthStatus}
              demoAccounts={DEMO_ACCOUNT_HINTS}
            />
          </Suspense>
        </div>

        <aside className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 lg:col-span-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
              How This Flow Works
            </p>
            <h2 className="mt-1 text-lg font-semibold text-white">
              Authentication Walkthrough
            </h2>
          </div>

          <ol className="space-y-3 text-sm text-slate-300">
            <li className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
              <span className="font-semibold text-white">
                1. Credentials Validation
              </span>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Submitting calls{" "}
                <code className="text-slate-200">
                  signIn(&quot;credentials&quot;, ...)
                </code>
                , posting to{" "}
                <code className="text-slate-200">
                  /api/auth/callback/credentials
                </code>{" "}
                and verifying against{" "}
                <code className="text-slate-200">authorize()</code>.
              </p>
            </li>

            <li className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
              <span className="font-semibold text-white">
                2. Encrypted JWT Cookie
              </span>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                NextAuth runs the{" "}
                <code className="text-slate-200">jwt</code> and{" "}
                <code className="text-slate-200">session</code> callbacks in{" "}
                <code className="text-slate-200">src/lib/auth.ts</code> and
                stores an HTTP-only session cookie.
              </p>
            </li>

            <li className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
              <span className="font-semibold text-white">
                3. Demo Accounts Ready Locally
              </span>
              <div className="mt-2 space-y-1.5 font-mono text-xs text-slate-300">
                {DEMO_ACCOUNT_HINTS.map((account) => (
                  <div
                    key={account.email}
                    className="flex items-center justify-between rounded bg-slate-900 px-2.5 py-1.5"
                  >
                    <span>{account.email}</span>
                    <span className="text-emerald-300">{account.password}</span>
                  </div>
                ))}
              </div>
            </li>
          </ol>
        </aside>
      </div>
    </div>
  );
}
