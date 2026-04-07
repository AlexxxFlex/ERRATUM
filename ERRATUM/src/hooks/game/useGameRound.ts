import { useEffect, useRef, useCallback } from "react";
import { useSession } from "@contexts/ctx";
import { useGame } from "@contexts/GameContext";
import { gameSessionsService } from "@services/game-sessions";
import { useGameActions } from "@contexts/GameActionsContext";

const POLLING_INTERVAL = 2000;

export function useGameRound(sessionId: number) {
  const { session } = useSession();
  const { state, setWaiting } = useGameActions();
  const { updateGameState, setGameStats, fetchGameState } = useGame();
  const pollingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const pollGameState = useCallback(async () => {
    if (!session) return;
    try {
      const gameState = await gameSessionsService.getState(sessionId, session);
      updateGameState(gameState);

      if (gameState.status === "finished") {
        setWaiting(false);
        try {
          const stats = await gameSessionsService.getStats(sessionId, session);
          setGameStats(stats);
        } catch {}
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
          pollingIntervalRef.current = null;
        }
        return;
      }

      if (!gameState.round_actions_submitted && state.isWaiting) {
        setWaiting(false);
        await fetchGameState();
      }
    } catch {}
  }, [sessionId, session, state.isWaiting, setWaiting, updateGameState, setGameStats, fetchGameState]);

  useEffect(() => {
    if (state.isWaiting && !pollingIntervalRef.current) {
      pollingIntervalRef.current = setInterval(pollGameState, POLLING_INTERVAL);
      pollGameState();
    }
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
        pollingIntervalRef.current = null;
      }
    };
  }, [state.isWaiting, pollGameState]);
}
