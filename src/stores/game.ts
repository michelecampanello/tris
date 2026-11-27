import { defineStore } from "pinia";
import { ref, computed } from "vue";

export type Player = "X" | "O";
export type Cell = Player | null;

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const CELL = 10;
const GAP = 1;
export const GRID_SIZE = CELL * 3 + GAP * 2; // 32
const OVERSHOOT = 2.5;

const cellCenter = (index: number) => ({
  x: (index % 3) * (CELL + GAP) + CELL / 2,
  y: Math.floor(index / 3) * (CELL + GAP) + CELL / 2,
});

export const useGameStore = defineStore("game", () => {
  const grid = ref<Cell[]>(Array(9).fill(null));
  const score = ref({ X: 0, O: 0, draws: 0 });

  const currentPlayer = computed<Player>(() => {
    const filled = grid.value.filter((cell) => cell !== null).length;
    return filled % 2 === 0 ? "X" : "O";
  });

  const winningLine = computed(() => {
    for (const line of LINES) {
      const [a, b, c] = line;
      if (
        grid.value[a] &&
        grid.value[a] === grid.value[b] &&
        grid.value[a] === grid.value[c]
      ) {
        return { player: grid.value[a], cells: line };
      }
    }
    return null;
  });

  const winner = computed(() => winningLine.value?.player ?? null);

  const isDraw = computed(
    () => !winner.value && grid.value.every((cell) => cell !== null),
  );

  const isOver = computed(() => Boolean(winner.value || isDraw.value));

  const activePlayer = computed<Player>(
    () => winner.value ?? currentPlayer.value,
  );

  const hasScore = computed(
    () => score.value.X + score.value.O + score.value.draws > 0,
  );

  const winningCells = computed(() => new Set(winningLine.value?.cells ?? []));

  const winningLineCoords = computed(() => {
    if (!winningLine.value) return null;
    const [start, , end] = winningLine.value.cells;
    const a = cellCenter(start);
    const b = cellCenter(end);
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const ux = (b.x - a.x) / len;
    const uy = (b.y - a.y) / len;
    return {
      x1: a.x - ux * OVERSHOOT,
      y1: a.y - uy * OVERSHOOT,
      x2: b.x + ux * OVERSHOOT,
      y2: b.y + uy * OVERSHOOT,
    };
  });

  function isWinningCell(index: number) {
    return winningCells.value.has(index);
  }

  function canFill(index: number) {
    return !grid.value[index] && !winner.value;
  }

  function fillCell(index: number) {
    if (!canFill(index)) return;
    grid.value[index] = currentPlayer.value;

    if (winner.value) score.value[winner.value]++;
    else if (isDraw.value) score.value.draws++;
  }

  function resetGame() {
    grid.value = Array(9).fill(null);
  }

  function resetScore() {
    score.value = { X: 0, O: 0, draws: 0 };
    resetGame();
  }

  return {
    grid,
    score,
    currentPlayer,
    winner,
    winningLine,
    winningLineCoords,
    isDraw,
    isOver,
    activePlayer,
    hasScore,
    isWinningCell,
    canFill,
    fillCell,
    resetGame,
    resetScore,
  };
});
