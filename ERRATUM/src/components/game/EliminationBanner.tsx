import { View, Text } from "react-native";
import { gameStyles as styles } from "@styles/game.styles";

export function EliminationBanner() {
  return (
    <View style={styles.eliminationBanner}>
      <Text style={styles.eliminationText}>
        ❌ Vous avez été éliminé — vous pouvez continuer à observer la partie.
      </Text>
    </View>
  );
}
