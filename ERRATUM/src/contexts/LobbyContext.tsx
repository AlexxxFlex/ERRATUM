import { createContext, use, type PropsWithChildren } from "react";
import { ActivityIndicator, View, Text } from "react-native";

import { useLobbyData } from "@hooks/session/useLobbyData";
import {
  SESSION_ERRORS,
  DEFAULT_ERROR,
  FATAL_CODES,
} from "@utils/error-messages";
import { sessionStyles as styles } from "@styles/session.styles";
import type { GameSession, Player } from "@api";
import type { ToastState } from "@utils/types";

interface LobbyContextValue {
  gameSession: GameSession;
  sessionId: number;
  isCreator: boolean;
  isWaiting: boolean;
  canModerate: boolean;
  otherPlayers: Player[];
  isLeaving: boolean;
  isModerating: boolean;
  handleLeave: () => void;
  handleKick: (playerId: number) => void;
  handleBan: (playerId: number) => void;
  handleStart: () => void;
  handleDelete: () => void;
  toast: ToastState | null;
  setToast: (t: ToastState | null) => void;
  fatalToast: ToastState | null;
  setFatalToast: (t: ToastState | null) => void;
}

const LobbyContext = createContext<LobbyContextValue | null>(null);

export function useLobby(): LobbyContextValue {
  const value = use(LobbyContext);
  if (!value)
    throw new Error("useLobby doit être utilisé dans <LobbyProvider>");
  return value;
}

export function LobbyProvider({
  sessionId,
  children,
}: PropsWithChildren<{ sessionId: number }>) {
  const data = useLobbyData(sessionId);
  const { isLoading, errorCode, fatalToast, gameSession } = data;

  if (isLoading) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  if (errorCode !== null && !FATAL_CODES.includes(errorCode) && !fatalToast) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text>{SESSION_ERRORS[errorCode] ?? DEFAULT_ERROR}</Text>
      </View>
    );
  }

  if (!gameSession && !fatalToast) return null;

  return (
    <LobbyContext.Provider
      value={{ ...data, gameSession: gameSession!, sessionId }}
    >
      {children}
    </LobbyContext.Provider>
  );
}
