import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { useState } from "react";
import QRCode from "react-native-qrcode-svg";
import { useLobby } from "@contexts/LobbyContext";
import { sessionStyles as styles } from "@styles/session.styles";

export function CreatorActions() {
  const { gameSession, otherPlayers, isModerating, handleStart, handleDelete } =
    useLobby();
  const [showQR, setShowQR] = useState(false);
  const canStart = otherPlayers.length > 0;

  return (
    <>
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => setShowQR((prev) => !prev)}
      >
        <Text style={styles.secondaryButtonText}>
          {showQR ? "Masquer le QR code" : "Afficher le QR code"}
        </Text>
      </TouchableOpacity>

      {showQR && (
        <View style={styles.qrWrapper}>
          <QRCode value={gameSession.invite_code} size={200} />
          <Text>
            {gameSession.invite_code}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleStart}
        disabled={isModerating || !canStart}
      >
        <Text style={styles.buttonText}>Démarrer la partie</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={handleDelete}
        disabled={isModerating}
      >
        <Text style={styles.secondaryButtonText}>Supprimer la session</Text>
      </TouchableOpacity>
    </>
  );
}
