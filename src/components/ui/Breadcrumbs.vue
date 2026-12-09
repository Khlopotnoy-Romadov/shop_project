<template>
  <nav class="flex flex-wrap items-center gap-1.5 text-sm text-zinc-500">
    <RouterLink to="/" class="transition hover:text-brand-500">Главная</RouterLink>
    <template v-for="(c, i) in crumbs" :key="i">
      <span class="text-zinc-400">/</span>
      <RouterLink v-if="c.to" :to="c.to" class="transition hover:text-brand-500">{{ c.label }}</RouterLink>
      <span v-else class="text-zinc-700 dark:text-zinc-200">{{ c.label }}</span>
    </template>
  </nav>
</template>

<script setup>
defineProps({
  crumbs: { type: Array, required: true },
})
</script>