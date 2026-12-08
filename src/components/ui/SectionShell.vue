<template>
  <section
    v-motion
    :initial="{ opacity: 0, y: 30 }"
    :visible="{ opacity: 1, y: 0 }"
    :duration="500"
    class="mx-auto max-w-7xl px-4 py-16 lg:px-8"
  >
    <div class="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 class="font-display text-2xl font-bold sm:text-3xl">{{ title }}</h2>
        <p v-if="subtitle" class="mt-2 text-zinc-500 dark:text-zinc-400">{{ subtitle }}</p>
      </div>
      <RouterLink v-if="link" :to="link.to" class="hidden text-sm text-brand-500 hover:underline sm:block">
        {{ link.label }} →
      </RouterLink>
    </div>
    <slot />
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  link: { type: Object, default: null },
})
</script>