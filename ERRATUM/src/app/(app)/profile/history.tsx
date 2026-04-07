import { View, Text, FlatList, ActivityIndicator } from "react-native";

import { useGameHistory } from "@hooks/profile/useGameHistory";
import { profileStyles as styles } from "@styles/profile.styles";
import { HistoryItem } from "@components/profile/HistoryItem";

export default function GameHistory() {
  const { history, isLoading, error } = useGameHistory();

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <HistoryItem session={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune partie jouée pour l'instant.</Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
