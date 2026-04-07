import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { GameProvider } from "@contexts/GameContext";
import { GameHeader } from "@components/game/GameHeader";
import { GameGrid } from "@components/game/GameGrid";
import { GameLegend } from "@components/game/GameLegend";
import { ShipDetailsModal } from "@components/game/ShipDetailsModal";
import { ActionPanel } from "@components/game/ActionPanel";
import { ShipTypesList } from "@components/game/ShipTypesList";
import { EndGameScreen } from "@components/game/EndGameScreen";
import { EliminationBanner } from "@components/game/EliminationBanner";
import { gameStyles as styles } from "@styles/game.styles";
import { useShipActions } from "@hooks/game/useShipActions";
import { useGameRound } from "@hooks/game/useGameRound";
import { useGame } from "@contexts/GameContext";

function GameScreenContent() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const sessionId = Number(id);
  const { gameState, gameStats, playerId } = useGame();

  useShipActions();
  useGameRound(sessionId);

  const isEliminated = gameState.ships.every((ship) => ship.owner_id !== playerId);

  if (gameState.status === "finished" && gameStats) {
    return <EndGameScreen stats={gameStats} />;
  }

  return (
    <SafeAreaView style={styles.root}>
      <GameHeader />
      {isEliminated && <EliminationBanner />}
      <View style={{ flex: 1 }}>
        <GameGrid />
      </View>
      <ActionPanel />
      <GameLegend />
      <ShipDetailsModal />
      <ShipTypesList sessionId={sessionId} />
    </SafeAreaView>
  );
}

export default function GameScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <GameProvider sessionId={Number(id)}>
      <GameScreenContent />
    </GameProvider>
  );
}
