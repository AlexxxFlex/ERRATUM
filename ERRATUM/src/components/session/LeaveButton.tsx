import { TouchableOpacity, Text } from "react-native";
import { useLobby } from "@contexts/LobbyContext";
import { sessionStyles as styles } from "@styles/session.styles";

export function LeaveButton() {
  const { isLeaving, handleLeave } = useLobby();

  return (
    <TouchableOpacity
      style={styles.secondaryButton}
      onPress={handleLeave}
      disabled={isLeaving}
    >
      <Text style={styles.secondaryButtonText}>Quitter la session</Text>
    </TouchableOpacity>
  );
}
