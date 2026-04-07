import type { GameAction } from "@api";

export interface GameActionsState {
  selectedShipId: number | null;
  selectedCellX: number | null;
  selectedCellY: number | null;
  pendingActions: GameAction[];
  showShipDetails: boolean;
  showShipTypes: boolean;
  isWaiting: boolean;
  submissionError: string | null;
  actionMode: "move" | "attack" | "inspect" | null;
  moveTargets: Set<string>;
  attackTargets: Set<string>;
}

export type GameActionsAction =
  | { type: "SELECT_SHIP"; shipId: number; x: number; y: number }
  | { type: "SELECT_CELL"; x: number; y: number }
  | { type: "SET_ACTION_MODE"; mode: "move" | "attack" | "inspect" | null }
  | { type: "ADD_ACTION"; action: GameAction }
  | { type: "REMOVE_ACTION"; shipId: number }
  | { type: "RESET_ACTIONS" }
  | { type: "SHOW_SHIP_DETAILS"; show: boolean }
  | { type: "SHOW_SHIP_TYPES"; show: boolean }
  | { type: "SET_WAITING"; isWaiting: boolean }
  | { type: "SET_SUBMISSION_ERROR"; error: string | null }
  | { type: "SET_TARGETS"; moveTargets: Set<string>; attackTargets: Set<string> }
  | { type: "RESET" };

export interface GameActionsContextValue {
  state: GameActionsState;
  selectShip: (shipId: number, x: number, y: number) => void;
  selectCell: (x: number, y: number) => void;
  setActionMode: (mode: "move" | "attack" | "inspect" | null) => void;
  addAction: (action: GameAction) => void;
  removeAction: (shipId: number) => void;
  resetActions: () => void;
  showShipDetails: (show: boolean) => void;
  showShipTypes: (show: boolean) => void;
  setWaiting: (isWaiting: boolean) => void;
  setSubmissionError: (error: string | null) => void;
  setTargets: (moveTargets: Set<string>, attackTargets: Set<string>) => void;
  reset: () => void;
}
