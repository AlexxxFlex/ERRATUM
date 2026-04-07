import { useState } from "react";

import { gameSessionsService } from "@services/game-sessions";
import { useSession } from "@ctx";
import { JOIN_ERRORS, DEFAULT_ERROR } from "@utils/error-messages";
import type { GameSession, ApiError } from "@api";
import type { ToastState } from "@utils/types";

export function useJoinSession() {
  const { session } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleScan = async (
    inviteCode: string,
    onSuccess: (joined: GameSession) => void,
  ) => {
    if (!session || scanned || isLoading) return;
    setScanned(true);
    setIsLoading(true);
    try {
      const result = await gameSessionsService.join(
        { invite_code: inviteCode },
        session,
      );
      onSuccess(result);
    } catch (err) {
      const { statusCode } = err as ApiError;
      setToast({
        message: JOIN_ERRORS[statusCode] ?? DEFAULT_ERROR,
        type: "error",
      });
      setScanned(false);
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, scanned, toast, setToast, handleScan };
}
