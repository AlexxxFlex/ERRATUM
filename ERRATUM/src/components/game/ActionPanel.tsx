import { View, Text, Pressable } from "react-native";
import { useGame } from "@contexts/GameContext";
import { useGameActions } from "@contexts/GameActionsContext";
import { gameStyles as styles } from "@styles/game.styles";

export function ActionPanel() {
  const { gameState } = useGame();
  const { state, setActionMode, selectCell, addAction, showShipDetails } =
    useGameActions();

  if (!state.actionMode) return null;

  const ship = gameState.ships.find((s) => s.id === state.selectedShipId);
  if (!ship) return null;

  const targets = Array.from(
    state.actionMode === "move" ? state.moveTargets : state.attackTargets,
  );

  const handleSelectTarget = (key: string) => {
    const [x, y] = key.split(",").map(Number);
    selectCell(x, y);
    addAction({
      type: state.actionMode as "move" | "attack",
      ship_id: ship.id,
      target_x: x,
      target_y: y,
    });
    setActionMode(null);
    showShipDetails(false);
  };

  return (
    <View style={styles.actionPanel}>
      <Text style={styles.targetLabel}>
        {state.actionMode === "move"
          ? "Cellules accessibles"
          : "Cibles d'attaque"}
        :
      </Text>
      <View style={styles.targetCells}>
        {targets.length > 0 ? (
          targets.map((key) => (
            <Pressable
              key={key}
              style={styles.targetCell}
              onPress={() => handleSelectTarget(key)}
            >
              <Text style={styles.targetCellText}>{key}</Text>
            </Pressable>
          ))
        ) : (
          <Text style={styles.emptyTargetText}>Aucune cible disponible</Text>
        )}
      </View>
      <View style={styles.actionPanelButtons}>
        <Pressable
          style={[styles.panelButton, styles.panelButtonCancel]}
          onPress={() => {
            setActionMode(null);
            showShipDetails(true);
          }}
        >
          <Text style={styles.panelButtonText}>Annuler</Text>
        </Pressable>
      </View>
    </View>
  );
}
