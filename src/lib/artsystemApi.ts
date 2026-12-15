const API_BASE_URL = process.env.ARTSYSTEM_API_URL;
const REQUEST_TIMEOUT_MS = 15000;
const DEFAULT_EXPIRES_IN = 3600;

export interface ApiTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export type TokenResult =
  | { ok: true; tokens: ApiTokens }
  | { ok: false; status: number; error: string; details: string };

type OAuthResponse =
  | { status: number; data: Record<string, unknown> | null }
  | { status: 0; error: string };

async function postOAuth(body: Record<string, unknown>): Promise<OAuthResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}/artsystem-api/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: controller.signal,
    });
    return { status: response.status, data: await response.json().catch(() => null) };
  } catch (error) {
    const cause = (error as { cause?: { code?: string; message?: string } })?.cause;
    const detail = cause ? ` (${[cause.code, cause.message].filter(Boolean).join(": ")})` : "";
    return { status: 0, error: `${String(error)}${detail} url=${API_BASE_URL ?? "undefined"}` };
  } finally {
    clearTimeout(timeout);
  }
}

function errorFields(data: Record<string, unknown> | null) {
  return {
    error: typeof data?.error === "string" ? data.error : "",
    details: typeof data?.details === "string" ? data.details : "",
  };
}

async function requestToken(body: Record<string, unknown>): Promise<TokenResult> {
  const response = await postOAuth(body);
  if ("error" in response) {
    return { ok: false, status: 0, error: response.error, details: "" };
  }

  const { status, data } = response;
  if (status !== 200 || typeof data?.access_token !== "string" || typeof data?.refresh_token !== "string") {
    return { ok: false, status, ...errorFields(data) };
  }

  const expiresIn =
    typeof data.exp === "number" && typeof data.iat === "number" && data.exp > data.iat
      ? data.exp - data.iat
      : DEFAULT_EXPIRES_IN;

  return {
    ok: true,
    tokens: { accessToken: data.access_token, refreshToken: data.refresh_token, expiresIn },
  };
}

export function loginWithPassword(cpfCnpj: string, username: string, password: string) {
  return requestToken({
    origin: "API",
    cpf_cnpj: cpfCnpj,
    fcmToken: null,
    username,
    password,
    grant_type: "password",
  });
}

export function refreshAccessToken(cpfCnpj: string, refreshToken: string) {
  return requestToken({
    origin: "API",
    cpf_cnpj: cpfCnpj,
    refresh_token: refreshToken,
    grant_type: "refresh_token",
  });
}

export async function logoutSession(
  cpfCnpj: string,
  accessToken: string,
): Promise<{ ok: true } | { ok: false; status: number; error: string; details: string }> {
  const response = await postOAuth({
    origin: "API",
    cpf_cnpj: cpfCnpj,
    token: accessToken,
    grant_type: "logout",
  });
  if ("error" in response) {
    return { ok: false, status: 0, error: response.error, details: "" };
  }
  if (response.status !== 200) {
    return { ok: false, status: response.status, ...errorFields(response.data) };
  }
  return { ok: true };
}
