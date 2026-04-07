import { useState, useEffect } from "react";
import { useSession } from "@ctx";
import { gameSessionsService } from "@services/game-sessions";
import type { GameMap } from "@api";

export function useGameMap(sessionId: number) {
  const { session } = useSession();
  const [gameMap, setGameMap] = useState<GameMap | null>(null);

  useEffect(() => {
    if (!session) return;
    gameSessionsService.getMap(sessionId, session).then(setGameMap).catch(() => {});
  }, [sessionId, session]);

  return { gameMap };
}
