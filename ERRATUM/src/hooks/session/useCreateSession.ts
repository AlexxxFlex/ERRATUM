import { useState } from "react";

import { gameSessionsService } from "@services/game-sessions";
import { useSession } from "@ctx";
import { DEFAULT_ERROR } from "@utils/error-messages";
import type { ToastState } from "@utils/types";

export function useCreateSession() {
  const { session } = useSession();
  const [sessionName, setSessionName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleCreate = async (onSuccess: (id: number) => void) => {
    if (!session || !sessionName.trim()) return;
    setIsLoading(true);
    try {
      const result = await gameSessionsService.create(
        { name: sessionName.trim() },
        session,
      );
      onSuccess(result.id);
    } catch {
      setToast({ message: DEFAULT_ERROR, type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sessionName,
    setSessionName,
    isLoading,
    toast,
    setToast,
    handleCreate,
  };
}
