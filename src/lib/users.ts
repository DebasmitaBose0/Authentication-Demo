import { createHash, timingSafeEqual } from "crypto";
import type { UserRole } from "@/types/next-auth";

export interface DemoUserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
}

export interface DemoAccountHint {
  label: string;
  email: string;
  password: string;
  role: UserRole;
}

function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "hex");
  const bufB = Buffer.from(b, "hex");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * Sample user directory for demonstrating NextAuth CredentialsProvider.
 * In production, query your database (e.g., Prisma/Postgres) and verify with bcrypt/argon2.
 */
const DEMO_USERS: DemoUserRecord[] = [
  {
    id: "usr_member_01",
    name: "Alex Rivera",
    email: "demo@nextauth.dev",
    role: "Member",
    passwordHash: sha256Hex("password123"),
  },
  {
    id: "usr_admin_02",
    name: "Jordan Chen",
    email: "admin@nextauth.dev",
    role: "Admin",
    passwordHash: sha256Hex("admin123"),
  },
];

export const DEMO_ACCOUNT_HINTS: DemoAccountHint[] = [
  {
    label: "Demo Member",
    email: "demo@nextauth.dev",
    password: "password123",
    role: "Member",
  },
  {
    label: "Demo Admin",
    email: "admin@nextauth.dev",
    password: "admin123",
    role: "Admin",
  },
];

/** Verifies email and password against the demo directory using constant-time comparison. */
export function verifyDemoCredentials(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = DEMO_USERS.find((candidate) => candidate.email === normalizedEmail);
  if (!user) return null;

  const incomingHash = sha256Hex(password);
  if (!safeEqualHex(incomingHash, user.passwordHash)) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
