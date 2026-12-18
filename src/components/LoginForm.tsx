"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import type { DemoAccountHint } from "@/lib/users";

interface LoginFormProps {
  oauthStatus: {
    github: boolean;
    google: boolean;
  };
  demoAccounts: DemoAccountHint[];
}

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: "Invalid email or password. Try one of the demo accounts below.",
  OAuthSignin: "Could not start the OAuth sign-in flow. Check your provider credentials.",
  OAuthCallback: "OAuth callback failed. Verify the callback URL and client secret.",
  AccessDenied: "Access was denied for this account.",
  Default: "Authentication failed. Please try again.",
};

export function LoginForm({ oauthStatus, demoAccounts }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const urlError = searchParams.get("error");

  const [email, setEmail] = useState("demo@nextauth.dev");
  const [password, setPassword] = useState("password123");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    urlError ? AUTH_ERROR_MESSAGES[urlError] ?? AUTH_ERROR_MESSAGES.Default : null
  );

  async function handleCredentialsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (!result || result.error) {
        setErrorMessage(
          AUTH_ERROR_MESSAGES[result?.error ?? "CredentialsSignin"] ??
            AUTH_ERROR_MESSAGES.Default
        );
        return;
      }

      router.push(result.url || callbackUrl);
      router.refresh();
    } catch {
      setErrorMessage("Unexpected error while signing in.");
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemoAccount(account: DemoAccountHint) {
    setEmail(account.email);
    setPassword(account.password);
    setErrorMessage(null);
  }

  if (status === "authenticated") {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/80 p-8 shadow-xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
          Already Authenticated
        </span>
        <h2 className="mt-4 text-2xl font-semibold text-white">
          Welcome back, {session.user.name}
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Signed in as{" "}
          <span className="font-mono text-slate-200">{session.user.email}</span>{" "}
          using <span className="font-mono text-slate-200">{session.user.provider}</span>.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Open Protected Dashboard
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-rose-500/40 hover:text-rose-200"
          >
            Sign out to switch accounts
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
          Custom NextAuth Sign-In Page
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
          Sign in to your account
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Redirects to{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-200">
            {callbackUrl}
          </code>{" "}
          after authentication.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleCredentialsSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium uppercase tracking-wider text-slate-300"
          >
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="demo@nextauth.dev"
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-xs font-medium uppercase tracking-wider text-slate-300"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Signing in..." : "Sign in with Credentials"}
        </button>
      </form>

      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
        <p className="text-xs font-medium text-slate-300">
          Quick-fill demo credentials:
        </p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {demoAccounts.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => fillDemoAccount(account)}
              className="flex flex-col items-start rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-left transition hover:border-emerald-500/40 hover:bg-slate-800/80"
            >
              <span className="text-xs font-semibold text-emerald-300">
                {account.label} ({account.role})
              </span>
              <span className="mt-0.5 font-mono text-[11px] text-slate-400">
                {account.email}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-800" />
        <span className="text-xs uppercase tracking-wider text-slate-500">
          OAuth Providers
        </span>
        <div className="h-px flex-1 bg-slate-800" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={!oauthStatus.github}
          onClick={() => signIn("github", { callbackUrl })}
          className="flex flex-col items-center justify-center rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>Continue with GitHub</span>
          <span className="mt-0.5 text-[11px] text-slate-400">
            {oauthStatus.github ? "Configured" : "Set GITHUB_ID & SECRET"}
          </span>
        </button>

        <button
          type="button"
          disabled={!oauthStatus.google}
          onClick={() => signIn("google", { callbackUrl })}
          className="flex flex-col items-center justify-center rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>Continue with Google</span>
          <span className="mt-0.5 text-[11px] text-slate-400">
            {oauthStatus.google ? "Configured" : "Set GOOGLE_CLIENT_ID"}
          </span>
        </button>
      </div>
    </div>
  );
}
