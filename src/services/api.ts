import type { User } from "../types/Auth";
import { getStoredAuth } from "./authStorage";

const BASE_URL = `${import.meta.env.BASE_URL}data`;
const RESPONSE_DELAY_MS = 400;

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) {
    throw new ApiError(response.status, `Request failed with status ${response.status}.`);
  }
  return (await response.json()) as T;
}

export function simulateDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS));
}

export async function authenticatedRequest<T>(
  handler: (user: User) => T | Promise<T>,
): Promise<T> {
  await simulateDelay();
  const auth = getStoredAuth();
  if (!auth) {
    throw new ApiError(401, "Your session has ended. Log in again.");
  }
  return handler(auth.user);
}
