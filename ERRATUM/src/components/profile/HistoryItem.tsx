import { Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

import { profileStyles as styles } from "@styles/profile.styles";
import { STATE_LABELS, formatShortDate } from "@utils/profile";
import type { GameSession } from "@api";

interface Props {
  session: GameSession;
}

export function HistoryItem({ session }: Props) {
  return (
    <TouchableOpacity
      style={styles.historyItem}
      onPress={() => router.push(`/profile/history/${session.id}` as any)}
    >
      <Text style={styles.historyItemTitle}>{session.name}</Text>
      <Text style={styles.historyItemMeta}>
        {STATE_LABELS[session.state] ?? session.state} · {session.players.length} joueur(s)
      </Text>
      {session.ended_at && (
        <Text style={styles.historyItemMeta}>
          Terminée le {formatShortDate(session.ended_at)}
        </Text>
      )}
    </TouchableOpacity>
  );
}
