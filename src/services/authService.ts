import type { AuthResponse, LoginDto } from "../types/Auth";
import { ApiError, simulateDelay } from "./api";

export const DEMO_ACCOUNT = {
  name: "Demo Member",
  email: "demo@repset.test",
  password: "demo1234",
};

export const authService = {
  login: async ({ email, password }: LoginDto): Promise<AuthResponse> => {
    await simulateDelay();
    if (email.toLowerCase() !== DEMO_ACCOUNT.email || password !== DEMO_ACCOUNT.password) {
      throw new ApiError(401, "Email or password is incorrect.");
    }
    return {
      token: `demo-${crypto.randomUUID()}`,
      user: { name: DEMO_ACCOUNT.name, email: DEMO_ACCOUNT.email },
    };
  },
};
