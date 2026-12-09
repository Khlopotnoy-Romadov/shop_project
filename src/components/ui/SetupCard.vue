<template>
  <RouterLink
    :to="to"
    class="block overflow-hidden rounded-2xl border border-zinc-200 transition hover:border-brand-500 dark:border-white/10"
  >
    <div class="grid aspect-video place-items-center bg-zinc-100 text-5xl dark:bg-white/5">ПК</div>

    <div class="p-4">
      <h3 class="font-display font-bold">{{ setup.name }}</h3>
      <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{{ setup.desc }}</p>
      <p class="mt-3 font-display font-bold">
        {{ setup.price }} <span class="text-sm font-normal text-zinc-400">за набор</span>
      </p>
    </div>
  </RouterLink>
</template>

<script setup>
defineProps({
  setup: { type: Object, required: true },
  to: { type: String, default: '/collections' },
})
</script>