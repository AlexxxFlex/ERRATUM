import { useEffect } from "react";
import { useGame } from "@contexts/GameContext";
import { useGameActions } from "@contexts/GameActionsContext";
import { getCellsInRange } from "@utils/range";

export function useShipActions() {
  const { gameMap, gameState, shipTypeMap } = useGame();
  const { state, setTargets } = useGameActions();

  useEffect(() => {
    if (!state.selectedShipId || !gameMap || !shipTypeMap) return;

    const ship = gameState.ships.find((s) => s.id === state.selectedShipId);
    if (!ship) return;

    const shipType = shipTypeMap.get(ship.ship_type_id);
    if (!shipType) return;

    // Get occupied cells for move validation
    const occupiedCells = new Set<string>();
    gameState.ships.forEach((s) => {
      if (s.id !== ship.id) {
        occupiedCells.add(`${s.x},${s.y}`);
      }
    });

    // Calculate move targets (must be unoccupied, only 1 cell in any direction)
    const moveTargets = getCellsInRange(
      ship.x,
      ship.y,
      1,
      gameMap.width,
      gameMap.height,
      occupiedCells
    );

    // Calculate attack targets (can include occupied cells)
    const attackRange = shipType.attack_range ?? shipType.speed;
    const attackTargets = getCellsInRange(
      ship.x,
      ship.y,
      attackRange,
      gameMap.width,
      gameMap.height
    );

    setTargets(moveTargets, attackTargets);
  }, [state.selectedShipId, gameMap, gameState, shipTypeMap, setTargets]);
}
