import { createContext } from "react";
import type { LoginDto, User } from "../types/Auth";

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (dto: LoginDto) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
