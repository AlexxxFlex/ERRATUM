import { useState } from "react";

import { useSession } from "@ctx";
import { REFRESH_ERRORS, DEFAULT_ERROR } from "@utils/error-messages";
import type { ApiError } from "@api";
import type { ToastState } from "@utils/types";

export function useRefreshToken() {
  const { signOut, refreshSession } = useSession();
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleRefresh = async () => {
    try {
      await refreshSession();
      setToast({ message: "Token rafraîchi avec succès.", type: "success" });
    } catch (err) {
      const { statusCode } = err as ApiError;
      if (statusCode === 401) {
        signOut();
      } else {
        setToast({
          message: REFRESH_ERRORS[statusCode] ?? DEFAULT_ERROR,
          type: "error",
        });
      }
    }
  };

  return { toast, setToast, handleRefresh, signOut };
}