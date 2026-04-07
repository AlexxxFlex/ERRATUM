import { View, Text, Pressable, Alert } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useGame } from "@contexts/GameContext";
import { useGameActions } from "@contexts/GameActionsContext";
import { useSubmitActions } from "@hooks/game/useSubmitActions";
import { gameStyles as styles } from "@styles/game.styles";


export function GameHeader() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { gameState } = useGame();
  const { state, showShipTypes, resetActions } = useGameActions();
  const { submitActions } = useSubmitActions(Number(id));

  const hasActions = state.pendingActions.length > 0;
  const canSubmit = !gameState.round_actions_submitted && hasActions;

  const handleSubmitActions = async () => {
    if (!canSubmit) return;
    const error = await submitActions();
    if (error) Alert.alert("Erreur lors de la soumission", error);
  };

  return (
    <>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerText}>Tour {gameState.round}</Text>
        </View>
        <View style={styles.headerResourcesRow}>
          <Text style={styles.headerText}>⛏ {gameState.resources.ore}</Text>
          {state.pendingActions.length > 0 && (
            <Text style={[styles.headerText, styles.headerActionCount]}>
              {state.pendingActions.length} action(s)
            </Text>
          )}
        </View>
      </View>

      {!gameState.round_actions_submitted && (
        <View style={styles.headerActionsBar}>
          <Pressable
            style={[styles.headerButton, styles.headerButtonAdd]}
            onPress={() => showShipTypes(true)}
          >
            <Text style={styles.headerButtonText}>+ Vaisseau</Text>
          </Pressable>
          <Pressable
            style={[
              styles.headerButton,
              canSubmit
                ? styles.headerButtonSubmit
                : styles.headerButtonSubmitDisabled,
            ]}
            onPress={handleSubmitActions}
            disabled={!canSubmit}
          >
            <Text style={styles.headerButtonText}>
              Valider ({state.pendingActions.length})
            </Text>
          </Pressable>
          {hasActions && (
            <Pressable
              style={[styles.headerButton, styles.headerButtonReset]}
              onPress={() => resetActions()}
            >
              <Text style={styles.headerButtonText}>↶</Text>
            </Pressable>
          )}
        </View>
      )}

      {gameState.round_actions_submitted && (
        <View style={styles.waitingHeaderBar}>
          <Text style={styles.waitingHeaderText}>
            ⏳ En attente de validation des autres joueurs...
          </Text>
        </View>
      )}
    </>
  );
}
