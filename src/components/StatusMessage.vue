<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { X, Circle } from "@lucide/vue";
import { useGameStore } from "../stores/game";

const { winner, isDraw, currentPlayer, activePlayer } = storeToRefs(
  useGameStore(),
);

const stateKey = computed(() =>
  winner.value
    ? `win-${winner.value}`
    : isDraw.value
      ? "draw"
      : `turn-${currentPlayer.value}`,
);

const isX = computed(() => activePlayer.value === "X");
</script>

<template>
  <div
    role="status"
    aria-live="polite"
    class="flex h-14 items-center justify-center"
  >
    <Transition
      mode="out-in"
      enter-active-class="transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
      enter-from-class="opacity-0 translate-y-2 scale-95"
      leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
      leave-to-class="opacity-0 -translate-y-2 scale-95"
    >
      <!-- Vittoria -->
      <p
        v-if="winner"
        :key="stateKey"
        class="inline-flex items-center gap-3 rounded-full border py-2 pr-5 pl-2 text-2xl font-bold tracking-tight text-slate-50 backdrop-blur-xl sm:text-3xl"
        :class="
          isX
            ? 'border-rose-400/45 bg-rose-500/15 shadow-[0_0_32px_-8px_rgba(244,63,94,0.65)]'
            : 'border-emerald-400/45 bg-emerald-500/15 shadow-[0_0_32px_-8px_rgba(16,185,129,0.65)]'
        "
      >
        <span
          class="grid size-10 place-items-center rounded-full"
          :class="
            isX
              ? 'bg-rose-500/20 text-rose-300'
              : 'bg-emerald-500/20 text-emerald-300'
          "
        >
          <X v-if="isX" aria-hidden="true" class="size-6 stroke-[2.75]" />
          <Circle v-else aria-hidden="true" class="size-6 stroke-[2.75]" />
        </span>
        <span>
          <span class="sr-only">{{ winner }}</span>
          ha vinto!
        </span>
      </p>

      <p
        v-else-if="isDraw"
        class="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/6 py-2 pr-5 pl-2 text-2xl font-bold tracking-tight text-slate-50 backdrop-blur-xl sm:text-3xl"
      >
        <span
          class="grid size-10 place-items-center gap-0 rounded-full bg-white/10"
          aria-hidden="true"
        >
          <span class="flex -space-x-1">
            <X class="size-4 stroke-3 text-rose-300" />
            <Circle class="size-4 stroke-3 text-emerald-300" />
          </span>
        </span>
        Pareggio!
      </p>

      <p
        v-else
        class="inline-flex items-center gap-3 text-xl font-medium text-slate-300 sm:text-2xl"
      >
        Turno di
        <span
          class="relative grid size-10 place-items-center rounded-xl border"
          :class="
            isX
              ? 'border-rose-400/40 bg-rose-500/10 text-rose-400'
              : 'border-emerald-400/40 bg-emerald-500/10 text-emerald-400'
          "
        >
          <span
            aria-hidden="true"
            class="absolute inset-0 animate-ping rounded-xl opacity-20 [animation-duration:2s] motion-reduce:hidden"
            :class="isX ? 'bg-rose-400' : 'bg-emerald-400'"
          />
          <X
            v-if="isX"
            aria-hidden="true"
            class="relative size-6 stroke-[2.75]"
          />
          <Circle
            v-else
            aria-hidden="true"
            class="relative size-6 stroke-[2.75]"
          />
          <span class="sr-only">{{ currentPlayer }}</span>
        </span>
      </p>
    </Transition>
  </div>
</template>
