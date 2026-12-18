import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { verifyDemoCredentials } from "@/lib/users";

export const oauthStatus = {
  github: Boolean(process.env.GITHUB_ID && process.env.GITHUB_SECRET),
  google: Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  ),
};

/**
 * Central NextAuth.js configuration shared by:
 * - `/api/auth/[...nextauth]/route.ts` (Auth API handler)
 * - `getServerSession(authOptions)` in Server Components and Route Handlers
 */
export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,

  // Use encrypted JWT cookies so sessions work cleanly without a database adapter.
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // Override NextAuth's built-in sign-in route with our custom `/login` page.
  pages: {
    signIn: "/login",
    error: "/login",
  },

  // Authentication Providers:
  // 1. CredentialsProvider works immediately locally with demo accounts.
  // 2. GitHubProvider and GoogleProvider activate automatically when env credentials are provided.
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Email & Password",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "demo@nextauth.dev",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        return verifyDemoCredentials(credentials.email, credentials.password);
      },
    }),

    ...(oauthStatus.github
      ? [
          GitHubProvider({
            clientId: process.env.GITHUB_ID!,
            clientSecret: process.env.GITHUB_SECRET!,
          }),
        ]
      : []),

    ...(oauthStatus.google
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
          }),
        ]
      : []),
  ],

  callbacks: {
    // Runs whenever a JWT is created (on sign-in) or updated.
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.role = user.role ?? "Member";
      }
      if (account) {
        token.provider = account.provider;
      }
      return token;
    },

    // Shapes the session object exposed to `useSession()` and `getServerSession()`.
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role ?? "Member";
        session.user.provider = token.provider ?? "credentials";
      }
      return session;
    },
  },
};
