import { useApiAction } from "@hooks/session/useApiAction";
import { gameSessionsService } from "@services/game-sessions";

export function useLeaveSession() {
  const { isLoading, toast, setToast, execute } = useApiAction();

  const handleLeave = (sessionId: number, onSuccess: () => void) =>
    execute((token) => gameSessionsService.leave(sessionId, token), onSuccess);

  return { isLoading, toast, setToast, handleLeave };
}
