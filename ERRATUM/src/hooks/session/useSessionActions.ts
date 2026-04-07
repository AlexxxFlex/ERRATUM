import { useLeaveSession } from "@hooks/session/useLeaveSession";
import { useSessionModeration } from "@hooks/session/useSessionModeration";
import type { ToastState } from "@utils/types";

/**
 * Agrège les actions de session (leave + modération) pour un sessionId donné.
 * Lie le sessionId à chaque handler et fusionne les états de toast.
 */
export function useSessionActions(sessionId: number) {
  const {
    isLoading: isLeaving,
    toast: leaveToast,
    setToast: setLeaveToast,
    handleLeave,
  } = useLeaveSession();
  const {
    isLoading: isModerating,
    toast: modToast,
    setToast: setModToast,
    handleDelete,
    handleKick,
    handleBan,
    handleStart,
  } = useSessionModeration();

  const toast = leaveToast ?? modToast;
  const setToast = (leaveToast ? setLeaveToast : setModToast) as (
    t: ToastState | null,
  ) => void;

  return {
    isLeaving,
    isModerating,
    toast,
    setToast,
    handleLeave: (onSuccess: () => void) => handleLeave(sessionId, onSuccess),
    handleKick: (playerId: number) => handleKick(sessionId, playerId),
    handleBan: (playerId: number) => handleBan(sessionId, playerId),
    handleStart: (onSuccess: () => void) => handleStart(sessionId, onSuccess),
    handleDelete: (onSuccess: () => void) => handleDelete(sessionId, onSuccess),
  };
}
