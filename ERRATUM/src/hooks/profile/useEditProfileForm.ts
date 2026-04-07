import { useState } from "react";
import { profileService } from "@services/profile";
import { useSession } from "@ctx";
import {
  DEFAULT_ERROR,
  PASSWORD_MISMATCH_ERROR,
  PROFILE_ERRORS,
  PROFILE_UPDATE_SUCCESS,
} from "@utils/error-messages";
import type { ApiError, Profile } from "@api";
import type { ToastState } from "@utils/types";

export function useEditProfileForm(initialProfile: Profile | null) {
  const { session } = useSession();

  const [name, setName] = useState(initialProfile?.name ?? "");
  const [email, setEmail] = useState(initialProfile?.email ?? "");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleSubmit = async () => {
    if (!session) return;

    if (password && password !== passwordConfirmation) {
      setToast({ message: PASSWORD_MISMATCH_ERROR, type: "error" });
      return;
    }

    setIsLoading(true);
    try {
      await profileService.update(
        {
          name,
          email,
          ...(password
            ? { password, password_confirmation: passwordConfirmation }
            : {}),
        },
        session,
      );
      setToast({ message: PROFILE_UPDATE_SUCCESS, type: "success" });
    } catch (err) {
      const { statusCode, errors } = err as ApiError;
      // Prefer field-level errors from the API over generic messages
      const firstFieldError =
        errors && Object.values(errors).flat()[0];
      setToast({
        message: firstFieldError ?? PROFILE_ERRORS[statusCode] ?? DEFAULT_ERROR,
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    fields: { name, email, password, passwordConfirmation },
    setters: { setName, setEmail, setPassword, setPasswordConfirmation },
    isLoading,
    toast,
    setToast,
    handleSubmit,
  };
}
