import { useState, useEffect, useCallback } from "react";
import { gameSessionsService } from "@services/game-sessions";
import { useSession } from "@ctx";
import { DEFAULT_ERROR } from "@utils/error-messages";
import type { GameSession, SessionStats } from "@api";

interface HistoryDetail {
  session: GameSession;
  stats: SessionStats;
}

export function useHistoryDetail(sessionId: number) {
  const { session } = useSession();
  const [detail, setDetail] = useState<HistoryDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDetail = useCallback(async () => {
    if (!session) return;
    setIsLoading(true);
    setError(null);
    try {
      // Fetch session info and stats in parallel
      const [gameSession, stats] = await Promise.all([
        gameSessionsService.get(sessionId, session),
        gameSessionsService.getStats(sessionId, session),
      ]);
      setDetail({ session: gameSession, stats });
    } catch {
      setError(DEFAULT_ERROR);
    } finally {
      setIsLoading(false);
    }
  }, [session, sessionId]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return { detail, isLoading, error };
}
