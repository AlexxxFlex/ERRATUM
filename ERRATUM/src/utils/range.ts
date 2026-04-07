export function getCellsInRange(
  x: number,
  y: number,
  range: number,
  mapWidth: number,
  mapHeight: number,
  occupiedCells?: Set<string>
): Set<string> {
  const cells = new Set<string>();

  for (let dx = -range; dx <= range; dx++) {
    for (let dy = -range; dy <= range; dy++) {
      if (dx === 0 && dy === 0) continue;

      const manhattan = Math.abs(dx) + Math.abs(dy);
      if (manhattan > range) continue;

      const nx = x + dx;
      const ny = y + dy;

      if (nx >= 0 && nx < mapWidth && ny >= 0 && ny < mapHeight) {
        const key = `${nx},${ny}`;
        if (!occupiedCells || !occupiedCells.has(key)) {
          cells.add(key);
        }
      }
    }
  }

  return cells;
}
