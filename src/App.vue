<script setup lang="ts">
import Grid from "./components/Grid.vue";
import Scoreboard from "./components/Scoreboard.vue";
import ResetButton from "./components/ResetButton.vue";
import StatusMessage from "./components/StatusMessage.vue";
import Header from "./components/Header.vue";
import Background from "./components/Background.vue";
</script>

<template>
  <main
    class="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 text-slate-50 antialiased"
  >
    <Background />
    <section class="mx-auto flex w-full max-w-md flex-col items-center gap-5">
      <Header />
      <StatusMessage />
      <Grid />
      <ResetButton />
      <Scoreboard />
    </section>
  </main>
</template>
