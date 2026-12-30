import type { AuthResponse } from "../types/Auth";

const AUTH_KEY = "repset.auth";

export function saveAuth(auth: AuthResponse): void {
  sessionStorage.setItem(AUTH_KEY, JSON.stringify(auth));
}

export function getStoredAuth(): AuthResponse | null {
  try {
    const stored = sessionStorage.getItem(AUTH_KEY);
    return stored ? (JSON.parse(stored) as AuthResponse) : null;
  } catch {
    return null;
  }
}

export function clearAuth(): void {
  sessionStorage.removeItem(AUTH_KEY);
}
