import { View, Text } from "react-native";
import { gameStyles as styles } from "@styles/game.styles";

export function GameLegend() {
  return (
    <View style={styles.legend}>
      <View style={styles.legendItem}>
        <View style={[styles.legendDot, styles.ownShip]} />
        <Text style={styles.legendText}>Vos vaisseaux</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.legendDot, styles.enemyShip]} />
        <Text style={styles.legendText}>Ennemis</Text>
      </View>
      <View style={styles.legendItem}>
        <Text style={styles.resource}>◆</Text>
        <Text style={styles.legendText}> Ressource</Text>
      </View>
    </View>
  );
}
