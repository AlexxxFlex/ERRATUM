import { useState, useCallback, useEffect } from "react";
import { gameSessionsService } from "@services/game-sessions";
import { useSession } from "@ctx";
import type { GameSession, ApiError } from "@api";

const POLL_INTERVAL = 5_000;

export function useGameSession(id: number) {
  const { session } = useSession();
  const [gameSession, setGameSession] = useState<GameSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorCode, setErrorCode] = useState<number | null>(null);

  const fetchSession = useCallback(async () => {
    if (!session) return;
    try {
      const result = await gameSessionsService.get(id, session);
      setGameSession(result);
      setErrorCode(null);
    } catch (err) {
      const { statusCode } = err as ApiError;
      setErrorCode(statusCode ?? -1);
    } finally {
      setIsLoading(false);
    }
  }, [id, session]);

  useEffect(() => {
    fetchSession();
    const interval = setInterval(fetchSession, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchSession]);

  return { gameSession, isLoading, errorCode };
}
