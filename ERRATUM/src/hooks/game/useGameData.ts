import { useMemo } from "react";
import { Dimensions } from "react-native";

import { useProfile } from "@hooks/profile/useProfile";
import { useGameMap } from "@hooks/game/useGameMap";
import { useGameState } from "@hooks/game/useGameState";
import { useShipTypes } from "@hooks/game/useShipTypes";
import type { Ship } from "@api";

const SCREEN_W = Dimensions.get("window").width;

export function useGameData(sessionId: number) {
  const { profile } = useProfile();
  const { gameMap } = useGameMap(sessionId);
  const { gameState, fetchState } = useGameState(sessionId);
  const { shipTypeMap } = useShipTypes();

  const playerId = profile?.id ?? -1;

  const shipMap = useMemo(() => {
    const m = new Map<string, Ship>();
    if (gameState?.ships) {
      gameState.ships.forEach((s) => m.set(`${s.x},${s.y}`, s));
    }
    return m;
  }, [gameState?.ships]);

  const resourceSet = useMemo(
    () => {
      if (!gameMap?.resource_nodes) return new Set<string>();
      return new Set(gameMap.resource_nodes.map((n) => `${n.x},${n.y}`));
    },
    [gameMap?.resource_nodes],
  );

  const cells = useMemo(() => {
    if (!gameMap) return [];
    const arr: Array<{ x: number; y: number; key: string }> = [];
    for (let y = 0; y < gameMap.height; y++)
      for (let x = 0; x < gameMap.width; x++)
        arr.push({ x, y, key: `${x},${y}` });
    return arr;
  }, [gameMap]);

  const cellSize = gameMap
    ? Math.max(36, Math.floor(SCREEN_W / gameMap.width))
    : 40;

  return {
    gameMap,
    gameState,
    shipTypeMap,
    shipMap,
    resourceSet,
    cells,
    playerId,
    cellSize,
    fetchState,
  };
}

