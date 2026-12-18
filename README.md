# NextAuth.js Authentication Demo (Next.js App Router)

Complete authentication demo built with **Next.js 16 (App Router)** and **NextAuth.js v4**, featuring:

- Central NextAuth configuration (`src/lib/auth.ts`) and App Router handler (`src/app/api/auth/[...nextauth]/route.ts`)
- Providers setup: `CredentialsProvider` (working out of the box) + conditional `GitHubProvider` and `GoogleProvider`
- Custom login page at `/login` (`src/app/login/page.tsx`, `src/components/LoginForm.tsx`)
- Sign in / sign out flow (`src/components/Navbar.tsx`, `src/components/SignOutButton.tsx`)
- Session handling on both client (`useSession()` via `<SessionProvider>`) and server (`getServerSession(authOptions)`)
- Route protection via Next.js 16 Proxy (`src/proxy.ts`) and server-side guard on `/dashboard`
- Protected API verification endpoint at `/api/session-check`

## Getting Started

1. Install dependencies (already installed if bootstrapped):

   ```bash
   npm install
   ```

2. Review environment variables in `.env.local` (template in `.env.example`):

   - `NEXTAUTH_URL=http://localhost:3000`
   - `NEXTAUTH_SECRET=...` (pre-generated for local development)
   - Optional OAuth keys: `GITHUB_ID`, `GITHUB_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| Member | `demo@nextauth.dev` | `password123` |
| Admin | `admin@nextauth.dev` | `admin123` |
