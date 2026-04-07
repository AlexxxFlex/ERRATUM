import { Modal, View, Text, Pressable, ScrollView } from "react-native";
import { useGame } from "@contexts/GameContext";
import { useGameActions } from "@contexts/GameActionsContext";
import { gameStyles as styles } from "@styles/game.styles";

export function ShipDetailsModal() {
  const { shipTypeMap, gameState, playerId } = useGame();
  const { state, showShipDetails, setActionMode } = useGameActions();

  const ship = gameState.ships.find((s) => s.id === state.selectedShipId);
  const shipType = ship ? shipTypeMap.get(ship.ship_type_id) : null;
  const isOwnShip = ship && ship.owner_id === playerId;
  const hasSubmitted = gameState.round_actions_submitted;

  if (!ship || !shipType) return null;

  const handleActionMode = (mode: "move" | "attack") => {
    if (isOwnShip && !hasSubmitted) {
      setActionMode(mode);
      showShipDetails(false);
    }
  };

  const handleClose = () => {
    showShipDetails(false);
    setActionMode(null);
  };

  return (
    <Modal
      visible={state.showShipDetails}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{shipType.name.toUpperCase()}</Text>
            <Pressable onPress={handleClose}>
              <Text style={styles.closeButton}>✕</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.modalBody}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Position:</Text>
              <Text style={styles.statValue}>
                ({ship.x}, {ship.y})
              </Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Santé:</Text>
              <Text style={styles.statValue}>{ship.health} HP</Text>
            </View>

            {shipType.damage !== undefined && (
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Dégâts:</Text>
                <Text style={styles.statValue}>{shipType.damage}</Text>
              </View>
            )}

            {shipType.attack_range !== undefined && (
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Portée d'attaque:</Text>
                <Text style={styles.statValue}>{shipType.attack_range}</Text>
              </View>
            )}

            {shipType.gathering_rate !== undefined && (
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Taux de collecte:</Text>
                <Text style={styles.statValue}>{shipType.gathering_rate}</Text>
              </View>
            )}

            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Portée de mouvement:</Text>
              <Text style={styles.statValue}>{shipType.speed}</Text>
            </View>

            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Coût:</Text>
              <Text style={styles.statValue}>{shipType.cost} minerai</Text>
            </View>

            {isOwnShip && !hasSubmitted && (
              <View style={styles.actionButtons}>
                <Pressable
                  style={styles.actionButton}
                  onPress={() => handleActionMode("move")}
                >
                  <Text style={styles.actionButtonText}>Déplacer</Text>
                </Pressable>

                <Pressable
                  style={styles.actionButton}
                  onPress={() => handleActionMode("attack")}
                >
                  <Text style={styles.actionButtonText}>Attaquer</Text>
                </Pressable>
              </View>
            )}

            {hasSubmitted && (
              <View style={styles.waitingMessage}>
                <Text style={styles.waitingText}>
                  En attente de validation des autres joueurs...
                </Text>
              </View>
            )}

            {!isOwnShip && (
              <View style={styles.waitingMessage}>
                <Text style={styles.waitingText}>Vaisseau ennemi</Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
