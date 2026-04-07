import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import {
  FATAL_CODES,
  SESSION_REMOVED_MESSAGE,
  SESSION_KICKED_MESSAGE,
} from "@utils/error-messages";
import type { SessionState } from "@api";
import type { ToastState } from "@utils/types";

export function useSessionRedirect(
  sessionId: number,
  errorCode: number | null,
  gameState: SessionState | undefined,
) {
  const router = useRouter();
  const [fatalToast, setFatalToast] = useState<ToastState | null>(null);
  const isRedirectingRef = useRef(false);

  useEffect(() => {
    if (
      errorCode === null ||
      !FATAL_CODES.includes(errorCode) ||
      isRedirectingRef.current
    )
      return;
    isRedirectingRef.current = true;
    const message =
      errorCode === 404 ? SESSION_REMOVED_MESSAGE : SESSION_KICKED_MESSAGE;
    setFatalToast({ message, type: "error" });
    setTimeout(() => router.replace("/play" as any), 2000);
  }, [errorCode, router]);

  useEffect(() => {
    if (gameState === "running") router.replace(`/game/${sessionId}` as any);
  }, [gameState, sessionId, router]);

  return { fatalToast, setFatalToast };
}
