import { useCallback } from "react";
import { useSession } from "@contexts/ctx";
import { gameSessionsService } from "@services/game-sessions";
import { useGameActions } from "@contexts/GameActionsContext";
import type { SubmitActionsRequest } from "@api";

export function useSubmitActions(sessionId: number) {
  const { session } = useSession();
  const { state, setWaiting, setSubmissionError, resetActions } = useGameActions();

  const submitActions = useCallback(async () => {
    if (!session || state.pendingActions.length === 0) return "";

    try {
      const request: SubmitActionsRequest = {
        actions: state.pendingActions,
      };

      const response = await gameSessionsService.submitActions(
        sessionId,
        request,
        session
      );

      if (response.validated) {
        resetActions();
        setWaiting(true);
        return "";
      } else {
        const errorMessages = response.errors
          .map((e) => `Action ${e.index}: ${e.message}`)
          .join("\n");
        setSubmissionError(errorMessages);
        return errorMessages;
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Erreur lors de la soumission";
      setSubmissionError(errorMsg);
      return errorMsg;
    }
  }, [session, state.pendingActions, sessionId, setWaiting, setSubmissionError, resetActions]);

  return { submitActions };
}
