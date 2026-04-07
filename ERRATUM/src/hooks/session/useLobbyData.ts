import { useRouter } from "expo-router";

import { useProfile } from "@hooks/profile/useProfile";
import { useGameSession } from "@hooks/session/useGameSession";
import { useSessionRedirect } from "@hooks/session/useSessionRedirect";
import { useSessionActions } from "@hooks/session/useSessionActions";
import { SESSION_REMOVED_MESSAGE } from "@utils/error-messages";
import type { Player } from "@api";

export function useLobbyData(sessionId: number) {
  const router = useRouter();
  const { profile } = useProfile();
  const { gameSession, isLoading, errorCode } = useGameSession(sessionId);
  const { fatalToast, setFatalToast } = useSessionRedirect(
    sessionId,
    errorCode,
    gameSession?.state,
  );
  const {
    isLeaving,
    isModerating,
    toast,
    setToast,
    handleLeave,
    handleKick,
    handleBan,
    handleStart,
    handleDelete,
  } = useSessionActions(sessionId);

  const isCreator = profile?.id === gameSession?.creator.id;
  const isWaiting = gameSession?.state === "waiting";
  const canModerate = isCreator && !!isWaiting;
  const otherPlayers =
    gameSession?.players.filter(
      (p: Player) => p.id !== gameSession.creator.id,
    ) ?? [];

  const leave = () => handleLeave(() => router.replace("/play" as any));
  const start = () =>
    handleStart(() => router.replace(`/game/${sessionId}` as any));
  const del = () =>
    handleDelete(() => {
      setFatalToast({ message: SESSION_REMOVED_MESSAGE, type: "error" });
      setTimeout(() => router.replace("/play" as any), 2000);
    });

  return {
    gameSession,
    isLoading,
    errorCode,
    isCreator,
    isWaiting,
    canModerate,
    otherPlayers,
    isLeaving,
    isModerating,
    toast,
    setToast,
    fatalToast,
    setFatalToast,
    handleLeave: leave,
    handleKick,
    handleBan,
    handleStart: start,
    handleDelete: del,
  };
}
