import { useState, useEffect, useCallback } from "react";
import { gameSessionsService } from "@services/game-sessions";
import { useSession } from "@ctx";
import { DEFAULT_ERROR } from "@utils/error-messages";
import type { GameSession } from "@api";

export function useGameHistory() {
  const { session } = useSession();
  const [history, setHistory] = useState<GameSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    if (!session) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await gameSessionsService.getHistory(session);
      setHistory(data.gameSessions);
    } catch {
      setError(DEFAULT_ERROR);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return { history, isLoading, error };
}
