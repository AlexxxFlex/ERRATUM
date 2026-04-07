import type { GameActionsState, GameActionsAction } from "./game-actions.types";

export const initialState: GameActionsState = {
  selectedShipId: null,
  selectedCellX: null,
  selectedCellY: null,
  pendingActions: [],
  showShipDetails: false,
  showShipTypes: false,
  isWaiting: false,
  submissionError: null,
  actionMode: null,
  moveTargets: new Set(),
  attackTargets: new Set(),
};

export function gameActionsReducer(
  state: GameActionsState,
  action: GameActionsAction
): GameActionsState {
  switch (action.type) {
    case "SELECT_SHIP":
      return { ...state, selectedShipId: action.shipId, selectedCellX: action.x, selectedCellY: action.y, showShipDetails: true };
    case "SELECT_CELL":
      return { ...state, selectedCellX: action.x, selectedCellY: action.y };
    case "SET_ACTION_MODE":
      return { ...state, actionMode: action.mode, submissionError: null };
    case "ADD_ACTION":
      return {
        ...state,
        pendingActions: [
          ...state.pendingActions.filter((a) => a.ship_id !== action.action.ship_id),
          action.action,
        ],
      };
    case "REMOVE_ACTION":
      return { ...state, pendingActions: state.pendingActions.filter((a) => a.ship_id !== action.shipId) };
    case "RESET_ACTIONS":
      return { ...state, pendingActions: [], selectedShipId: null, selectedCellX: null, selectedCellY: null, actionMode: null, moveTargets: new Set(), attackTargets: new Set() };
    case "SHOW_SHIP_DETAILS":
      return { ...state, showShipDetails: action.show };
    case "SHOW_SHIP_TYPES":
      return { ...state, showShipTypes: action.show };
    case "SET_WAITING":
      return { ...state, isWaiting: action.isWaiting };
    case "SET_SUBMISSION_ERROR":
      return { ...state, submissionError: action.error };
    case "SET_TARGETS":
      return { ...state, moveTargets: action.moveTargets, attackTargets: action.attackTargets };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}
