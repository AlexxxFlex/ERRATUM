import { memo, useCallback } from "react";
import { View, Text, Pressable } from "react-native";
import { gameStyles as styles } from "@styles/game.styles";
import { useGameActions } from "@contexts/GameActionsContext";
import type { Ship } from "@api";

interface Props {
  size: number;
  ship: Ship | undefined;
  isResource: boolean;
  playerId: number;
  x: number;
  y: number;
}

function compareShips(prev: Ship | undefined, next: Ship | undefined) {
  if (prev === next) return true;
  if (!prev || !next) return false;
  return (
    prev.id === next.id &&
    prev.owner_id === next.owner_id &&
    prev.health === next.health &&
    prev.x === next.x &&
    prev.y === next.y
  );
}

function CellComponent({ size, ship, isResource, playerId, x, y }: Props) {
  const { selectShip, selectCell } = useGameActions();

  const handlePress = useCallback(() => {
    if (ship) {
      selectShip(ship.id, x, y);
    } else {
      selectCell(x, y);
    }
  }, [ship, selectShip, selectCell, x, y]);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.cell, { width: size, height: size }]}
    >
      {isResource && !ship && <Text style={styles.resource}>◆</Text>}
      {ship && (
        <View
          style={[
            styles.ship,
            ship.owner_id === playerId ? styles.ownShip : styles.enemyShip,
          ]}
        >
          <Text style={styles.shipText}>{ship.health}</Text>
        </View>
      )}
    </Pressable>
  );
}

export const Cell = memo(CellComponent, (prevProps, nextProps) => {
  return (
    prevProps.size === nextProps.size &&
    prevProps.playerId === nextProps.playerId &&
    prevProps.isResource === nextProps.isResource &&
    prevProps.x === nextProps.x &&
    prevProps.y === nextProps.y &&
    compareShips(prevProps.ship, nextProps.ship)
  );
});
