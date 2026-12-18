import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

/**
 * Protected API route demonstrating server-side session validation via `getServerSession`.
 */
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json(
      {
        authenticated: false,
        error: "Unauthorized — sign in first to inspect the server session.",
      },
      { status: 401 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    checkedAt: new Date().toISOString(),
    session,
  });
}
