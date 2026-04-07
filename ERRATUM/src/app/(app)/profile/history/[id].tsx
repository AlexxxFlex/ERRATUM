import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";

import { useHistoryDetail } from "@hooks/profile/useHistoryDetail";
import { profileStyles as styles } from "@styles/profile.styles";
import { PlayerStatsCard } from "@components/profile/PlayerStatsCard";
import { formatLongDate } from "@utils/profile";

export default function HistoryDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { detail, isLoading, error } = useHistoryDetail(Number(id));

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !detail) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>{error ?? "Partie introuvable."}</Text>
      </View>
    );
  }

  const { session, stats } = detail;

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollViewContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Informations de la session */}
      <View style={styles.card}>
        <Text style={styles.label}>Partie</Text>
        <Text style={styles.value}>{session.name}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Tours joués</Text>
          <Text style={styles.statValue}>{stats.rounds}</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Début</Text>
          <Text style={styles.statValue}>{formatLongDate(session.started_at)}</Text>
        </View>
        <View style={styles.statRowLast}>
          <Text style={styles.statLabel}>Fin</Text>
          <Text style={styles.statValue}>{formatLongDate(session.ended_at)}</Text>
        </View>
      </View>

      {/* Classement des joueurs */}
      <Text style={styles.sectionTitle}>Classement</Text>

      {stats.players.filter((p) => p.player != null).map((playerStats) => (
        <PlayerStatsCard
          key={playerStats.player.id}
          playerStats={playerStats}
          isWinner={stats.winner?.id === playerStats.player.id}
        />
      ))}
    </ScrollView>
  );
}
