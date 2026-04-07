import { createContext, use, useMemo, useReducer, type PropsWithChildren } from "react";
import { gameActionsReducer, initialState } from "./game-actions.reducer";
import type { GameActionsContextValue } from "./game-actions.types";

export type { GameActionsContextValue } from "./game-actions.types";

const GameActionsContext = createContext<GameActionsContextValue | null>(null);

export function useGameActions(): GameActionsContextValue {
  const value = use(GameActionsContext);
  if (!value) throw new Error("useGameActions doit être utilisé dans <GameActionsProvider>");
  return value;
}

export function GameActionsProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(gameActionsReducer, initialState);

  const value = useMemo<GameActionsContextValue>(() => ({
    state,
    selectShip: (shipId, x, y) => dispatch({ type: "SELECT_SHIP", shipId, x, y }),
    selectCell: (x, y) => dispatch({ type: "SELECT_CELL", x, y }),
    setActionMode: (mode) => dispatch({ type: "SET_ACTION_MODE", mode }),
    addAction: (action) => dispatch({ type: "ADD_ACTION", action }),
    removeAction: (shipId) => dispatch({ type: "REMOVE_ACTION", shipId }),
    resetActions: () => dispatch({ type: "RESET_ACTIONS" }),
    showShipDetails: (show) => dispatch({ type: "SHOW_SHIP_DETAILS", show }),
    showShipTypes: (show) => dispatch({ type: "SHOW_SHIP_TYPES", show }),
    setWaiting: (isWaiting) => dispatch({ type: "SET_WAITING", isWaiting }),
    setSubmissionError: (error) => dispatch({ type: "SET_SUBMISSION_ERROR", error }),
    setTargets: (moveTargets, attackTargets) => dispatch({ type: "SET_TARGETS", moveTargets, attackTargets }),
    reset: () => dispatch({ type: "RESET" }),
  }), [state]);

  return (
    <GameActionsContext.Provider value={value}>
      {children}
    </GameActionsContext.Provider>
  );
}
