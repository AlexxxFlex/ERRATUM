import { createContext, use, useState, type PropsWithChildren, Dispatch, SetStateAction, useEffect } from "react";
import { ActivityIndicator, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useGameData } from "@hooks/game/useGameData";
import { gameStyles } from "@styles/game.styles";
import { GameActionsProvider } from "@contexts/GameActionsContext";
import type { GameMap, GameState, Ship, ShipType, SessionStats } from "@api";

interface GameContextValue {
  gameMap: GameMap;
  gameState: GameState;
  shipTypeMap: Map<number, ShipType>;
  shipMap: Map<string, Ship>;
  resourceSet: Set<string>;
  cells: Array<{ x: number; y: number; key: string }>;
  playerId: number;
  cellSize: number;
  updateGameState: Dispatch<SetStateAction<GameState | null>>;
  gameStats: SessionStats | null;
  setGameStats: Dispatch<SetStateAction<SessionStats | null>>;
  fetchGameState: () => Promise<void>;
}

const GameContext = createContext<GameContextValue | null>(null);

export function useGame(): GameContextValue {
  const value = use(GameContext);
  if (!value) throw new Error("useGame doit être utilisé dans <GameProvider>");
  return value;
}

export function GameProvider({
  sessionId,
  children,
}: PropsWithChildren<{ sessionId: number }>) {
  const data = useGameData(sessionId);
  const [gameStats, setGameStats] = useState<SessionStats | null>(null);
  const [currentGameState, setCurrentGameState] = useState<GameState | null>(
    data.gameState
  );

  useEffect(() => {
    if (data.gameState) {
      setCurrentGameState(data.gameState);
    }
  }, [data.gameState]);

  if (!data.gameMap || !data.gameState) {
    return (
      <SafeAreaView style={gameStyles.loading}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={gameStyles.loadingText}>Chargement de la partie…</Text>
      </SafeAreaView>
    );
  }

  const contextValue: GameContextValue = {
    gameMap: data.gameMap,
    shipTypeMap: data.shipTypeMap,
    shipMap: data.shipMap,
    resourceSet: data.resourceSet,
    cells: data.cells,
    playerId: data.playerId,
    cellSize: data.cellSize,
    gameState: currentGameState || data.gameState,
    updateGameState: setCurrentGameState,
    gameStats,
    setGameStats,
    fetchGameState: data.fetchState,
  };

  return (
    <GameContext.Provider value={contextValue}>
      <GameActionsProvider>{children}</GameActionsProvider>
    </GameContext.Provider>
  );
}

