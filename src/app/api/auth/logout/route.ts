import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { logoutSession } from "@/lib/artsystemApi";
import { clearAuthCookies } from "@/lib/auth";
import { API_TOKEN_COOKIE, SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export async function POST() {
  const cookieStore = await cookies();
  const session = await verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
  const accessToken = cookieStore.get(API_TOKEN_COOKIE)?.value;

  if (session && accessToken) {
    const result = await logoutSession(session.cpfCnpj, accessToken);
    if (!result.ok) {
      console.error("Falha ao encerrar a sessão na API:", result.status, result.error, result.details);
    }
  }

  const response = NextResponse.json({ ok: true });
  clearAuthCookies(response);
  return response;
}
