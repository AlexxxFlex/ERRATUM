import { FlatList, ScrollView } from "react-native";
import { useGame } from "@contexts/GameContext";
import { Cell } from "./Cell";

export function GameGrid() {
  const { gameMap, cells, shipMap, resourceSet, playerId, cellSize } = useGame();

  return (
    <ScrollView horizontal contentContainerStyle={{ width: cellSize * gameMap.width }}>
      <FlatList
        data={cells}
        extraData={[playerId, shipMap, resourceSet]}
        keyExtractor={(item) => item.key}
        numColumns={gameMap.width}
        scrollEnabled
        initialNumToRender={gameMap.width * 3}
        maxToRenderPerBatch={gameMap.width * 2}
        windowSize={5}
        removeClippedSubviews
        renderItem={({ item }) => (
          <Cell
            size={cellSize}
            ship={shipMap.get(item.key)}
            isResource={resourceSet.has(item.key)}
            playerId={playerId}
            x={item.x}
            y={item.y}
          />
        )}
        getItemLayout={(_, index) => ({
          length: cellSize,
          offset: cellSize * Math.floor(index / gameMap.width),
          index,
        })}
      />
    </ScrollView>
  );
}
