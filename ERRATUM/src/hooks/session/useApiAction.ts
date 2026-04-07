import { useState } from "react";
import { useSession } from "@ctx";
import { DEFAULT_ERROR } from "@utils/error-messages";
import type { ToastState } from "@utils/types";

/**
 * Hook de base fournissant le pattern commun : session, isLoading, toast, execute.
 * Utilisé par useLeaveSession et useSessionModeration pour éviter la duplication.
 */
export function useApiAction() {
  const { session } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const execute = async (
    fn: (token: string) => Promise<unknown>,
    onSuccess?: () => void,
  ) => {
    if (!session || isLoading) return;
    setIsLoading(true);
    try {
      await fn(session);
      onSuccess?.();
    } catch {
      setToast({ message: DEFAULT_ERROR, type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return { session, isLoading, toast, setToast, execute };
}
