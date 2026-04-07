import { View, Text, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";

import { Toast } from "@toast";
import { indexStyles } from "@styles/index.styles";
import type { ToastState } from "@utils/types";

export default function Play() {
  const router = useRouter();
  const { error } = useLocalSearchParams<{ error?: string }>();
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (error) {
      setToast({ message: error, type: "error" });
    }
  }, [error]);

  return (
    <View style={indexStyles.container}>
      <TouchableOpacity
        style={indexStyles.button}
        onPress={() => router.push("/session/create" as any)}
      >
        <Text style={indexStyles.buttonText}>Créer une session</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={indexStyles.button}
        onPress={() => router.push("/session/scan" as any)}
      >
        <Text style={indexStyles.buttonText}>Rejoindre une session</Text>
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
