import { View, Text } from "react-native";

import { profileStyles as styles } from "@styles/profile.styles";
import { STAT_LABELS } from "@utils/profile";
import type { PlayerStats } from "@api";

interface Props {
  playerStats: PlayerStats;
  isWinner: boolean;
}

export function PlayerStatsCard({ playerStats, isWinner }: Props) {
  const { player, ...rest } = playerStats;

  if (!player) return null;

  // Seules les valeurs numériques sont des statistiques affichables
  const statEntries = Object.entries(rest).filter(
    ([, v]) => typeof v === "number",
  );

  return (
    <View style={styles.card}>
      <View style={styles.playerCardHeader}>
        <Text style={styles.value}>{player.name}</Text>
        {isWinner && (
          <View style={styles.winnerBadge}>
            <Text style={styles.winnerBadgeText}>Gagnant</Text>
          </View>
        )}
      </View>

      {statEntries.map(([key, value]) => (
        <View key={key} style={styles.statRow}>
          <Text style={styles.statLabel}>{STAT_LABELS[key] ?? key}</Text>
          <Text style={styles.statValue}>{String(value)}</Text>
        </View>
      ))}
    </View>
  );
}
