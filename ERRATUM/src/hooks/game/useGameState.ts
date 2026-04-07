import { useState, useEffect, useCallback } from "react";
import { useSession } from "@ctx";
import { gameSessionsService } from "@services/game-sessions";
import type { GameState } from "@api";

export function useGameState(sessionId: number) {
  const { session } = useSession();
  const [gameState, setGameState] = useState<GameState | null>(null);

  const fetchState = useCallback(async () => {
    if (!session) return;
    try {
      const state = await gameSessionsService.getState(sessionId, session);
      setGameState(state);
    } catch {}
  }, [sessionId, session]);

  useEffect(() => {
    fetchState();
  }, [fetchState]);

  return { gameState, fetchState };
}
