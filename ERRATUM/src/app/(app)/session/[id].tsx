import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import { LobbyProvider, useLobby } from "@contexts/LobbyContext";
import { SessionHeader } from "@components/session/SessionHeader";
import { PlayerRow } from "@components/session/PlayerRow";
import { CreatorActions } from "@components/session/CreatorActions";
import { LeaveButton } from "@components/session/LeaveButton";
import { Toast } from "@toast";
import { sessionStyles as styles } from "@styles/session.styles";
import type { Player } from "@api";

function SessionContent() {
  const {
    gameSession,
    canModerate,
    isCreator,
    isWaiting,
    toast,
    setToast,
    fatalToast,
    setFatalToast,
  } = useLobby();

  return (
    <View style={styles.container}>
      <SessionHeader />

      {gameSession.players.map((player: Player) => (
        <PlayerRow key={player.id} player={player} />
      ))}

      {canModerate && <CreatorActions />}
      {!isCreator && isWaiting && <LeaveButton />}

      <Toast
        message={toast?.message ?? ""}
        visible={!!toast}
        type={toast?.type}
        onHide={() => setToast(null)}
      />
      <Toast
        message={fatalToast?.message ?? ""}
        visible={!!fatalToast}
        type={fatalToast?.type}
        onHide={() => setFatalToast(null)}
      />
    </View>
  );
}

export default function Session() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <LobbyProvider sessionId={Number(id)}>
      <SessionContent />
    </LobbyProvider>
  );
}
