import { View, Text } from "react-native";
import { useLobby } from "@contexts/LobbyContext";
import { sessionStyles as styles } from "@styles/session.styles";

export function SessionHeader() {
  const { gameSession } = useLobby();
  const { name, players } = gameSession;

  return (
    <View style={styles.sessionHeader}>
      <Text style={styles.sessionTitle}>{name}</Text>
      <Text style={styles.sessionMeta}>
        {players.length} joueur{players.length > 1 ? "s" : ""}
      </Text>
    </View>
  );
}
