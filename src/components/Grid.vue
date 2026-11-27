<script setup lang="ts">
import { computed } from "vue";
import { X, Circle } from "@lucide/vue";
import { storeToRefs } from "pinia";
import { GRID_SIZE as SIZE, useGameStore } from "../stores/game";

const game = useGameStore();
const {
  grid,
  winner,
  winningLineCoords: lineCoords,
  currentPlayer,
  activePlayer,
} = storeToRefs(game);
const { fillCell, canFill, isWinningCell } = game;

const accent = computed(() =>
  activePlayer.value === "X" ? "rose" : "emerald",
);

const boardClass = computed(() =>
  accent.value === "rose"
    ? winner.value
      ? "border-rose-400/45"
      : "border-rose-400/20"
    : winner.value
      ? "border-emerald-400/45"
      : "border-emerald-400/20",
);

const glowClass = computed(() =>
  accent.value === "rose" ? "bg-rose-500/25" : "bg-emerald-500/25",
);

const cellClass = (cell: string | null, index: number) => {
  if (isWinningCell(index)) {
    return [
      "win-cell cursor-default",
      winner.value === "X"
        ? "bg-rose-500/15 border-rose-400/60 shadow-[0_0_28px_-6px_rgba(244,63,94,0.6),inset_0_0_18px_rgba(244,63,94,0.15)]"
        : "bg-emerald-500/15 border-emerald-400/60 shadow-[0_0_28px_-6px_rgba(16,185,129,0.6),inset_0_0_18px_rgba(16,185,129,0.15)]",
    ];
  }
  if (winner.value) {
    return "cursor-default bg-slate-900/40 border-white/5 opacity-35 saturate-50";
  }
  if (cell) {
    return "cursor-default bg-slate-800/50 border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]";
  }
  return [
    "cursor-pointer bg-slate-800/35 border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
    "hover:bg-slate-800/70 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)]",
    currentPlayer.value === "X"
      ? "hover:border-rose-400/35"
      : "hover:border-emerald-400/35",
    "active:translate-y-0 active:scale-95",
  ];
};
</script>

<template>
  <div
    class="relative isolate inline-block my-6 rounded-4xl border bg-linear-to-b from-slate-800/70 to-slate-950/85 p-[calc(var(--cell)*0.14)] backdrop-blur-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-500 [--cell:5.5rem] sm:[--cell:7rem]"
    :class="boardClass"
  >
    <!-- Alone ambientale che segue il turno / il vincitore -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] blur-3xl transition-colors duration-700"
      :class="glowClass"
    />

    <div class="relative">
      <div
        role="group"
        aria-label="Griglia di gioco del Tris"
        class="grid grid-cols-3 gap-[calc(var(--cell)*0.1)]"
      >
        <button
          v-for="(cell, index) in grid"
          :key="index"
          type="button"
          :disabled="!canFill(index)"
          :aria-label="`Cella ${index + 1}${cell ? `, ${cell}` : ', vuota'}`"
          @click="fillCell(index)"
          class="group relative grid size-(--cell) place-items-center rounded-2xl border p-[20%] transition-[background-color,border-color,box-shadow,opacity,transform,filter] duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          :class="cellClass(cell, index)"
        >
          <!-- Anteprima mossa (solo su dispositivi con hover) -->
          <template v-if="canFill(index)">
            <X
              v-if="currentPlayer === 'X'"
              aria-hidden="true"
              class="size-full stroke-[1.75] text-rose-400 opacity-0 scale-75 transition duration-200 group-hover:opacity-30 group-hover:scale-90"
            />
            <Circle
              v-else
              aria-hidden="true"
              class="size-full stroke-[1.75] text-emerald-400 opacity-0 scale-75 transition duration-200 group-hover:opacity-30 group-hover:scale-90"
            />
          </template>

          <!-- Simbolo giocato -->
          <X
            v-if="cell === 'X'"
            aria-hidden="true"
            class="mark mark-x size-full stroke-[2.5] text-rose-400 drop-shadow-[0_0_12px_rgba(251,113,133,0.55)]"
          />
          <Circle
            v-else-if="cell === 'O'"
            aria-hidden="true"
            class="mark mark-o size-full stroke-[2.5] text-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.55)]"
          />
        </button>
      </div>

      <!-- Linea vincente: stesso sistema di coordinate della griglia -->
      <svg
        v-if="lineCoords"
        :viewBox="`0 0 ${SIZE} ${SIZE}`"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <!-- alone -->
        <line
          v-bind="lineCoords"
          pathLength="1"
          stroke-linecap="round"
          stroke-width="2.6"
          class="win-line opacity-30 blur-[2px]"
          :class="winner === 'X' ? 'stroke-rose-400' : 'stroke-emerald-400'"
        />
        <!-- tratto principale -->
        <line
          v-bind="lineCoords"
          pathLength="1"
          stroke-linecap="round"
          stroke-width="1"
          class="win-line"
          :class="
            winner === 'X'
              ? 'stroke-rose-300 filter-[drop-shadow(0_0_6px_rgba(251,113,133,0.9))]'
              : 'stroke-emerald-300 filter-[drop-shadow(0_0_6px_rgba(52,211,153,0.9))]'
          "
        />
      </svg>
    </div>
  </div>
</template>

<style scoped>
/* Comparsa del simbolo */
.mark {
  animation: mark-pop 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.mark-x {
  --from-rotate: -60deg;
}
.mark-o {
  --from-rotate: 0deg;
}

@keyframes mark-pop {
  from {
    opacity: 0;
    transform: scale(0.35) rotate(var(--from-rotate));
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

/* Linea vincente */
.win-line {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw-line 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
}

@keyframes draw-line {
  to {
    stroke-dashoffset: 0;
  }
}

/* Celle vincenti: piccolo "rimbalzo" sincronizzato con la linea */
.win-cell {
  animation: win-bump 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.25s both;
}

@keyframes win-bump {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
  }
}

@media (prefers-reduced-motion: reduce) {
  .mark,
  .win-cell,
  .win-line {
    animation: none;
  }
  .win-line {
    stroke-dashoffset: 0;
  }
}
</style>
