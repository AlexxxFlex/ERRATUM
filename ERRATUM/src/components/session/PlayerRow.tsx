import { View, Text, TouchableOpacity } from "react-native";
import { useLobby } from "@contexts/LobbyContext";
import { sessionStyles as styles } from "@styles/session.styles";
import type { Player } from "@api";

interface Props {
  player: Player;
}

export function PlayerRow({ player }: Props) {
  const { gameSession, canModerate, isModerating, handleKick, handleBan } =
    useLobby();
  const isCreator = player.id === gameSession.creator.id;

  return (
    <View style={styles.playerRow}>
      <View>
        <Text style={styles.sessionPlayerCount}>{player.name}</Text>
        {isCreator && <Text style={styles.sessionMeta}>(créateur)</Text>}
      </View>

      {canModerate && !isCreator && (
        <View style={styles.playerActions}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => handleKick(player.id)}
            disabled={isModerating}
          >
            <Text style={styles.secondaryButtonText}>Expulser</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => handleBan(player.id)}
            disabled={isModerating}
          >
            <Text style={styles.secondaryButtonText}>Bannir</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
