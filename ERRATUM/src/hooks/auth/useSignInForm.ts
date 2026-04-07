import { useState } from "react";
import { router } from "expo-router";

import { useSession } from "@ctx";
import { AUTH_ERRORS, DEFAULT_ERROR } from "@utils/error-messages";
import type { ApiError } from "@api";

export function useSignInForm() {
  const { signIn } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) return;

    try {
      setErrorMessage(null);
      await signIn(email, password);
      router.replace("/");
    } catch (err) {
      const { statusCode } = err as ApiError;
      setErrorMessage(AUTH_ERRORS[statusCode] ?? DEFAULT_ERROR);
    }
  };

  return {
    fields: { email, password },
    setters: { setEmail, setPassword },
    errorMessage,
    setErrorMessage,
    handleSignIn,
  };
}
