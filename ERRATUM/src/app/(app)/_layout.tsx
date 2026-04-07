import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="session/create"
        options={{ title: "Nouvelle session" }}
      />
      <Stack.Screen
        name="session/scan"
        options={{ title: "Scanner un QR code" }}
      />
      <Stack.Screen name="session/[id]" options={{ title: "Session" }} />
      <Stack.Screen name="game/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="profile/edit" options={{ title: "Modifier le profil" }} />
      <Stack.Screen name="profile/history" options={{ title: "Historique des parties" }} />
      <Stack.Screen name="profile/history/[id]" options={{ title: "Détails de la partie" }} />
    </Stack>
  );
}
