<template>
  <header
    class="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur transition-colors dark:border-white/10 dark:bg-graphite-900/80"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <span class="font-display text-xl font-bold">SHOP</span>
      <div class="flex items-center gap-3">
        <span class="text-sm text-zinc-500">Меню</span>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<script setup>
import ThemeToggle from './ThemeToggle.vue'
</script>
