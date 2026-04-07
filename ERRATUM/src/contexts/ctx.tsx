import { use, createContext, type PropsWithChildren } from "react";

import { useStorageState } from "@hooks/auth/useStorageState";
import { authService } from "@auth";
import type { RegisterRequest } from "@api";

const AuthContext = createContext<{
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (data: RegisterRequest) => Promise<void>;
  signOut: () => void;
  refreshSession: () => Promise<void>;
  session?: string | null;
  isLoading: boolean;
}>({
  signIn: async () => {},
  signUp: async () => {},
  signOut: () => null,
  refreshSession: async () => {},
  session: null,
  isLoading: false,
});

export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }
  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState("access_token");
  const [[, refreshToken], setRefreshToken] = useStorageState("refresh_token");

  const storeTokens = (accessToken: string, refreshTok: string) => {
    setSession(accessToken);
    setRefreshToken(refreshTok);
  };

  return (
    <AuthContext.Provider
      value={{
        signIn: async (email, password) => {
          const tokens = await authService.login({ email, password });
          storeTokens(tokens.access_token, tokens.refresh_token);
        },
        signUp: async (data) => {
          const tokens = await authService.register(data);
          storeTokens(tokens.access_token, tokens.refresh_token);
        },
        signOut: () => {
          setSession(null);
          setRefreshToken(null);
        },
        refreshSession: async () => {
          if (!refreshToken) throw new Error("Aucun refresh token disponible.");
          const tokens = await authService.refresh(refreshToken);
          setSession(tokens.access_token);
        },
        session,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
