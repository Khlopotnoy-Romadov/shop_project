<template>
  <div class="mx-auto max-w-7xl px-4 py-10 lg:px-8">
    <h1 class="font-display text-3xl font-bold">Коллекции</h1>
    <p class="mt-2 text-zinc-500 dark:text-zinc-400">Готовые сетапы под задачу</p>

    <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SetupCard v-for="s in setups" :key="s.id" :setup="s" />
    </div>
  </div>
</template>

<script setup>
import SetupCard from '../components/ui/SetupCard.vue'
import { setups } from '../data/home'
</script>