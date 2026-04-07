import { useApiAction } from "@hooks/session/useApiAction";
import { gameSessionsService } from "@services/game-sessions";
import {
  KICK_SUCCESS_MESSAGE,
  BAN_SUCCESS_MESSAGE,
} from "@utils/error-messages";

export function useSessionModeration() {
  const { isLoading, toast, setToast, execute } = useApiAction();

  const handleDelete = (sessionId: number, onSuccess: () => void) =>
    execute((token) => gameSessionsService.delete(sessionId, token), onSuccess);

  const handleKick = (sessionId: number, playerId: number) =>
    execute(
      (token) =>
        gameSessionsService.kick(sessionId, { player_id: playerId }, token),
      () => setToast({ message: KICK_SUCCESS_MESSAGE, type: "success" }),
    );

  const handleBan = (sessionId: number, playerId: number) =>
    execute(
      (token) =>
        gameSessionsService.ban(sessionId, { player_id: playerId }, token),
      () => setToast({ message: BAN_SUCCESS_MESSAGE, type: "success" }),
    );

  const handleStart = (sessionId: number, onSuccess: () => void) =>
    execute((token) => gameSessionsService.start(sessionId, token), onSuccess);

  return {
    isLoading,
    toast,
    setToast,
    handleDelete,
    handleKick,
    handleBan,
    handleStart,
  };
}
