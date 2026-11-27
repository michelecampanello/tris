<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { X, Circle, Equal, RotateCcw } from "@lucide/vue";
import { useGameStore } from "../stores/game";

const game = useGameStore();
const { score, winner, isDraw, isOver, activePlayer, hasScore } =
  storeToRefs(game);
const { resetScore } = game;

type Column = {
  id: "X" | "draws" | "O";
  label: string;
  value: number;
  icon: typeof X;
  /** colonna "attiva": turno in corso, vincitore o pareggio */
  active: boolean;
  /** true se l'evidenziazione è per fine partita (più intensa) */
  final: boolean;
  tone: { text: string; activeBox: string; finalBox: string };
};

const columns = computed<Column[]>(() => [
  {
    id: "X",
    label: "Giocatore X",
    value: score.value.X,
    icon: X,
    active: !isDraw.value && activePlayer.value === "X",
    final: winner.value === "X",
    tone: {
      text: "text-rose-400",
      activeBox: "border-rose-400/30 bg-rose-500/[0.07]",
      finalBox:
        "border-rose-400/55 bg-rose-500/15 shadow-[0_0_28px_-8px_rgba(244,63,94,0.6)]",
    },
  },
  {
    id: "draws",
    label: "Pareggi",
    value: score.value.draws,
    icon: Equal,
    active: isDraw.value,
    final: isDraw.value,
    tone: {
      text: "text-slate-400",
      activeBox: "border-white/20 bg-white/5",
      finalBox:
        "border-white/30 bg-white/[0.08] shadow-[0_0_28px_-10px_rgba(255,255,255,0.35)]",
    },
  },
  {
    id: "O",
    label: "Giocatore O",
    value: score.value.O,
    icon: Circle,
    active: !isDraw.value && activePlayer.value === "O",
    final: winner.value === "O",
    tone: {
      text: "text-emerald-400",
      activeBox: "border-emerald-400/30 bg-emerald-500/[0.07]",
      finalBox:
        "border-emerald-400/55 bg-emerald-500/15 shadow-[0_0_28px_-8px_rgba(16,185,129,0.6)]",
    },
  },
]);
</script>

<template>
  <section
    aria-label="Punteggio"
    class="mb-4 flex w-full max-w-sm flex-col items-center gap-3 rounded-[1.75rem] border border-white/10 bg-linear-to-b from-slate-800/70 to-slate-950/85 p-3 backdrop-blur-xl shadow-[0_24px_50px_-20px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)]"
  >
    <dl class="grid w-full grid-cols-3 gap-2" aria-live="polite">
      <div
        v-for="col in columns"
        :key="col.id"
        class="relative flex flex-col items-center gap-1 rounded-2xl border px-2 pt-3 pb-2 transition-[background-color,border-color,box-shadow,opacity] duration-300"
        :class="
          col.final
            ? col.tone.finalBox
            : col.active
              ? col.tone.activeBox
              : 'border-transparent opacity-70'
        "
      >
        <dt
          class="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-slate-400"
        >
          <component
            :is="col.icon"
            aria-hidden="true"
            class="size-3.5 stroke-[2.75]"
            :class="col.tone.text"
          />
          <span :class="col.id === 'draws' ? '' : 'sr-only'">{{
            col.label
          }}</span>
          <span v-if="col.id !== 'draws'" aria-hidden="true">{{ col.id }}</span>
        </dt>

        <dd
          class="relative h-14 overflow-hidden text-5xl font-bold leading-14 tabular-nums text-slate-50"
        >
          <!-- Il numero scorre verso l'alto quando cambia -->
          <Transition
            mode="out-in"
            enter-active-class="transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
            enter-from-class="translate-y-full opacity-0"
            leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
            leave-to-class="-translate-y-full opacity-0"
          >
            <span :key="col.value" class="block">{{ col.value }}</span>
          </Transition>
        </dd>

        <!-- Indicatore di turno -->
        <span
          v-if="col.active && !isOver"
          aria-hidden="true"
          class="absolute -bottom-px left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full"
          :class="col.id === 'X' ? 'bg-rose-400' : 'bg-emerald-400'"
        />
      </div>
    </dl>

    <button
      type="button"
      :disabled="!hasScore"
      @click="resetScore"
      class="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-400 transition-colors duration-200 hover:bg-white/5 hover:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:pointer-events-none disabled:opacity-0"
    >
      <RotateCcw
        aria-hidden="true"
        class="size-3.5 transition-transform duration-500 group-hover:-rotate-180 motion-reduce:transition-none"
      />
      Azzera punteggio
    </button>
  </section>
</template>
