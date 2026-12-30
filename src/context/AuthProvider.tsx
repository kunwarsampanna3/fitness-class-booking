import { useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { queryKeys } from "../hooks/queryKeys";
import { authService } from "../services/authService";
import { clearAuth, getStoredAuth, saveAuth } from "../services/authStorage";
import type { LoginDto } from "../types/Auth";
import { AuthContext } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const [auth, setAuth] = useState(getStoredAuth);

  async function login(dto: LoginDto) {
    const response = await authService.login(dto);
    saveAuth(response);
    setAuth(response);
  }

  function logout() {
    clearAuth();
    setAuth(null);
    queryClient.removeQueries({ queryKey: queryKeys.bookings.all });
  }

  const user = auth?.user ?? null;

  return (
    <AuthContext value={{ user, isAuthenticated: user !== null, login, logout }}>
      {children}
    </AuthContext>
  );
}
