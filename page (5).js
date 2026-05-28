import { NextResponse } from "next/server";
import { isValidPassword, setSessionCookie, isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

// Check current login status
export async function GET() {
  return NextResponse.json({ authenticated: isAuthenticated() });
}

// Log in with the shared admin password
export async function POST(req) {
  const { password } = await req.json().catch(() => ({}));
  if (!isValidPassword(password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }
  setSessionCookie();
  return NextResponse.json({ ok: true });
}
