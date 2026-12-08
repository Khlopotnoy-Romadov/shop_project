<template>
  <section class="mx-auto max-w-7xl px-4 py-24 text-center">
    <h1 class="font-display text-3xl font-bold">Страница в разработке</h1>
    <p class="mt-3 text-zinc-500 dark:text-zinc-400">{{ route.path }}</p>
    <RouterLink to="/" class="mt-6 inline-block font-medium text-brand-500 hover:underline">
      На главную
    </RouterLink>
  </section>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
