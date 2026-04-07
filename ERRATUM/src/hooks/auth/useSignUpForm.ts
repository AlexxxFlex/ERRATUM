import { useState } from "react";
import { router } from "expo-router";

import { useSession } from "@ctx";
import {
  REGISTER_ERRORS,
  DEFAULT_ERROR,
  PASSWORD_MISMATCH_ERROR,
} from "@utils/error-messages";
import type { ApiError } from "@api";

export function useSignUpForm() {
  const { signUp } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignUp = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      !passwordConfirmation.trim()
    )
      return;

    if (password !== passwordConfirmation) {
      setErrorMessage(PASSWORD_MISMATCH_ERROR);
      return;
    }

    try {
      setErrorMessage(null);
      await signUp({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      router.replace("/");
    } catch (err) {
      const { statusCode } = err as ApiError;
      setErrorMessage(REGISTER_ERRORS[statusCode] ?? DEFAULT_ERROR);
    }
  };

  return {
    fields: { name, email, password, passwordConfirmation },
    setters: { setName, setEmail, setPassword, setPasswordConfirmation },
    errorMessage,
    setErrorMessage,
    handleSignUp,
  };
}
