import { apiClient } from "./api-client";
import type {
  LoginRequest,
  RegisterRequest,
  AuthTokens,
  RefreshResponse,
} from "@api";

export const authService = {
  login: (data: LoginRequest) =>
    apiClient.post<AuthTokens>("/auth/login", data),

  register: (data: RegisterRequest) =>
    apiClient.post<AuthTokens>("/auth/register", data),

  logout: (token: string, refreshToken?: string | null) =>
    apiClient.post<void>(
      "/auth/logout",
      { refresh_token: refreshToken ?? null },
      token,
    ),

  refresh: (refreshToken: string) =>
    apiClient.post<RefreshResponse>("/auth/refresh", {
      refresh_token: refreshToken,
    }),
};
