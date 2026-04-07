import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";

import { Toast } from "@toast";
import { useCreateSession } from "@hooks/session/useCreateSession";
import { createSessionStyles as styles } from "@styles/create-session.styles";

export default function CreateSession() {
  const router = useRouter();
  const {
    sessionName,
    setSessionName,
    isLoading,
    toast,
    setToast,
    handleCreate,
  } = useCreateSession();

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nom de la session"
        value={sessionName}
        onChangeText={setSessionName}
        editable={!isLoading}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          handleCreate((id) => router.replace(`/session/${id}` as any))
        }
        disabled={!sessionName.trim() || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text style={styles.buttonText}>Créer la session</Text>
        )}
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
