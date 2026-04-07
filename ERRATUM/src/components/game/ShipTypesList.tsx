import { Modal, View, Text, FlatList, Pressable, Alert } from "react-native";
import { useGame } from "@contexts/GameContext";
import { useGameActions } from "@contexts/GameActionsContext";
import { gameStyles as styles } from "@styles/game.styles";
import type { ShipType } from "@api";

export function ShipTypesList({ sessionId }: { sessionId: number }) {
  const { shipTypeMap, gameState } = useGame();
  const { state, showShipTypes } = useGameActions();

  const shipTypes = Array.from(shipTypeMap.values());
  const playerResources = gameState.resources.ore;
  const hasSubmitted = gameState.round_actions_submitted;

  const canBuy = (shipType: ShipType) =>
    playerResources >= shipType.cost && !hasSubmitted;

  const handleBuyClick = (shipType: ShipType) => {
    if (!canBuy(shipType)) {
      Alert.alert(
        "Impossible",
        "Ressources insuffisantes ou actions déjà soumises",
      );
      return;
    }
    Alert.alert(
      `Acheter ${shipType.name}?`,
      `Coût: ${shipType.cost} minerai. Cliquez sur une cellule libre pour placer le vaisseau.`,
      [{ text: "Annuler" }, { text: "OK" }],
    );
  };

  return (
    <Modal
      visible={state.showShipTypes}
      transparent
      animationType="slide"
      onRequestClose={() => showShipTypes(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, styles.modalContentFull]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Acheter un vaisseau</Text>
            <Pressable onPress={() => showShipTypes(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </Pressable>
          </View>

          <View style={styles.shipTypesHeader}>
            <Text style={styles.statValue}>
              Vaisseaux disponibles ({playerResources} minerai)
            </Text>
          </View>

          <FlatList
            data={shipTypes}
            keyExtractor={(item) => `ship-type-${item.id}`}
            renderItem={({ item: shipType }) => (
              <View style={styles.shipTypeItem}>
                <View style={styles.shipTypeItemHeader}>
                  <Text style={styles.shipTypeName}>
                    {shipType.name.toUpperCase()}
                  </Text>
                  <Text style={styles.shipTypeCost}>
                    {shipType.cost} minerai
                  </Text>
                </View>

                <View style={styles.shipTypeGrid}>
                  {shipType.damage !== undefined && (
                    <View style={styles.shipTypeStat}>
                      <Text style={styles.shipTypeStatLabel}>Dégâts</Text>
                      <Text style={styles.shipTypeStatValue}>
                        {shipType.damage}
                      </Text>
                    </View>
                  )}
                  {shipType.attack_range !== undefined && (
                    <View style={styles.shipTypeStat}>
                      <Text style={styles.shipTypeStatLabel}>
                        Portée attaque
                      </Text>
                      <Text style={styles.shipTypeStatValue}>
                        {shipType.attack_range}
                      </Text>
                    </View>
                  )}
                  {shipType.gathering_rate !== undefined && (
                    <View style={styles.shipTypeStat}>
                      <Text style={styles.shipTypeStatLabel}>Collecte</Text>
                      <Text style={styles.shipTypeStatValue}>
                        {shipType.gathering_rate}
                      </Text>
                    </View>
                  )}
                  <View style={styles.shipTypeStat}>
                    <Text style={styles.shipTypeStatLabel}>Santé</Text>
                    <Text style={styles.shipTypeStatValue}>
                      {shipType.base_health}
                    </Text>
                  </View>
                  <View style={styles.shipTypeStat}>
                    <Text style={styles.shipTypeStatLabel}>Mouvement</Text>
                    <Text style={styles.shipTypeStatValue}>
                      {shipType.speed}
                    </Text>
                  </View>
                </View>

                <Pressable
                  style={[
                    styles.buyButton,
                    !canBuy(shipType) && styles.buyButtonDisabled,
                  ]}
                  onPress={() => handleBuyClick(shipType)}
                  disabled={!canBuy(shipType)}
                >
                  <Text style={styles.actionButtonText}>
                    {!canBuy(shipType) ? "Ressources insuffisantes" : "Acheter"}
                  </Text>
                </Pressable>
              </View>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}
