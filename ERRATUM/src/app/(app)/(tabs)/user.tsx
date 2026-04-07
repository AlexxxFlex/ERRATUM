import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { router } from "expo-router";

import { Toast } from "@toast";
import { useProfile } from "@hooks/profile/useProfile";
import { useRefreshToken } from "@hooks/auth/useRefreshToken";
import { profileStyles as styles } from "@styles/profile.styles";

export default function User() {
  const { profile, isLoading } = useProfile();
  const { toast, setToast, handleRefresh, signOut } = useRefreshToken();

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Nom</Text>
        <Text style={styles.value}>{profile?.name ?? "—"}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Adresse e-mail</Text>
        <Text style={styles.value}>{profile?.email ?? "—"}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRefresh}>
        <Text style={styles.buttonText}>Rafraîchir le token</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/profile/edit" as any)}
      >
        <Text style={styles.buttonText}>Modifier le profil</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/profile/history" as any)}
      >
        <Text style={styles.secondaryButtonText}>Historique des parties</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={signOut}>
        <Text style={styles.secondaryButtonText}>Se déconnecter</Text>
      </TouchableOpacity>

      <Toast
        message={toast?.message ?? ""}
        visible={!!toast}
        type={toast?.type}
        onHide={() => setToast(null)}
      />
    </View>
  );
}
