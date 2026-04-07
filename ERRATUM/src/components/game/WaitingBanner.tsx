import { View, Text } from "react-native";
import { gameStyles as styles } from "@styles/game.styles";

export function WaitingBanner() {
  return (
    <View>
      <Text>
        ⏳ En attente de validation des autres joueurs...
      </Text>
    </View>
  );
}
