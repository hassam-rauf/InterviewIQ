import { jwtDecode } from "./jwt-decode";

export interface TokenPayload {
  sub: number;
  role: string;
  tier: string;
  exp: number;
}

export function saveToken(token: string) {
  localStorage.setItem("token", token);
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function removeToken() {
  localStorage.removeItem("token");
}

export function getPayload(): TokenPayload | null {
  const token = getToken();
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
}

export function isLoggedIn(): boolean {
  const payload = getPayload();
  if (!payload) return false;
  return payload.exp * 1000 > Date.now();
}

export function getUserId(): number | null {
  return getPayload()?.sub ?? null;
}

export function getUserTier(): string | null {
  return getPayload()?.tier ?? null;
}

export function getUserRole(): string | null {
  return getPayload()?.role ?? null;
}
