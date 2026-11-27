<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { RotateCcw } from "@lucide/vue";
import { useGameStore } from "../stores/game";

const game = useGameStore();
const { winner, isOver } = storeToRefs(game);
const { resetGame } = game;

/** Stesso schema colori della griglia: rosa = X, verde = O, neutro = pareggio */
const tone = computed(() => {
  if (winner.value === "X") {
    return {
      button:
        "border-rose-400/40 hover:border-rose-300/60 shadow-[0_10px_30px_-10px_rgba(244,63,94,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_14px_36px_-10px_rgba(244,63,94,0.75),inset_0_1px_0_rgba(255,255,255,0.1)] focus-visible:ring-rose-300/70",
      icon: "text-rose-300",
    };
  }
  if (winner.value === "O") {
    return {
      button:
        "border-emerald-400/40 hover:border-emerald-300/60 shadow-[0_10px_30px_-10px_rgba(16,185,129,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_14px_36px_-10px_rgba(16,185,129,0.75),inset_0_1px_0_rgba(255,255,255,0.1)] focus-visible:ring-emerald-300/70",
      icon: "text-emerald-300",
    };
  }
  return {
    button:
      "border-white/15 hover:border-white/30 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_14px_36px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] focus-visible:ring-white/60",
    icon: "text-slate-300",
  };
});

/** Porta il focus sul pulsante quando appare, così da tastiera basta premere Invio */
const buttonRef = ref<HTMLButtonElement | null>(null);
watch(isOver, async (over) => {
  if (!over) return;
  await nextTick();
  buttonRef.value?.focus({ preventScroll: true });
});
</script>

<template>
  <div class="flex min-h-14 justify-center">
    <!-- La Transition anima il wrapper: così non entra in conflitto con le transition del pulsante -->
    <Transition
      enter-active-class="transition duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] delay-300 motion-reduce:transition-none"
      enter-from-class="opacity-0 translate-y-3 scale-90"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="isOver">
        <button
          ref="buttonRef"
          type="button"
          @click="resetGame"
          class="group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border bg-linear-to-b from-slate-800/80 to-slate-900/90 px-6 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-xl transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:from-slate-700/80 hover:to-slate-900/90 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          :class="tone.button"
        >
          <RotateCcw
            aria-hidden="true"
            class="size-4 transition-transform duration-500 ease-out group-hover:-rotate-180 motion-reduce:transition-none"
            :class="tone.icon"
          />
          <span>Gioca ancora</span>
        </button>
      </div>
    </Transition>
  </div>
</template>
