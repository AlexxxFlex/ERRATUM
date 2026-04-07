import { View, Text, Pressable, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import type { SessionStats } from "@api";
import { gameStyles as styles } from "@styles/game.styles";

interface EndGameScreenProps {
  stats: SessionStats;
}

export function EndGameScreen({ stats }: EndGameScreenProps) {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.endGameContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.endGameTitle}>Partie terminée ! 🎉</Text>

        {stats.winner && (
          <View style={styles.winnerSection}>
            <Text style={styles.winnerLabel}>Gagnant:</Text>
            <Text style={styles.winnerName}>{stats.winner.name}</Text>
          </View>
        )}

        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>Statistiques</Text>

          <View style={styles.statItem}>
            <Text style={styles.statItemName}>Tours joués:</Text>
            <Text style={styles.statValue}>{stats.rounds}</Text>
          </View>

          <Text style={styles.rankingLabel}>Classement:</Text>

          {stats.players.map((playerStat, index) => (
            <View key={playerStat.player.id} style={styles.statItem}>
              <Text style={styles.statItemName}>{index + 1}. {playerStat.player.name}</Text>
              <Text style={styles.statValue}>Player {playerStat.player.id}</Text>
            </View>
          ))}
        </View>

        <Pressable style={styles.homeButton} onPress={() => router.push("/(app)/(tabs)/play")}>
          <Text style={styles.homeButtonText}>Retour à l'accueil</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
