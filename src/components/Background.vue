<template>
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10">
    <div
      class="orb absolute -top-32 -left-32 size-112 rounded-full bg-rose-500/20 blur-[110px]"
    />
    <div
      class="orb orb-delay absolute -right-32 -bottom-32 size-128 rounded-full bg-emerald-500/20 blur-[120px]"
    />
    <div
      class="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
    />
    <div
      class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,6,23,0.8)_100%)]"
    />
  </div>
</template>

<style scoped>
.orb {
  animation: drift 18s ease-in-out infinite alternate;
}
.orb-delay {
  animation-delay: -9s;
}

@keyframes drift {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(4rem, 3rem, 0) scale(1.12);
  }
}

@media (prefers-reduced-motion: reduce) {
  .orb {
    animation: none;
  }
}
</style>
