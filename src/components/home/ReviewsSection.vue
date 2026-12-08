<template>
  <SectionShell
    title="Сетапы покупателей"
    subtitle="Реальные отзывы и фото столов"
    :link="{ to: '/collections', label: 'Ещё фото' }"
  >
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <figure
        v-for="r in reviews"
        :key="r.id"
        class="overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10"
      >
        <div class="grid aspect-video place-items-center bg-zinc-100 text-5xl dark:bg-white/5">отзыв</div>

        <div class="p-4">
          <div class="flex items-center justify-between">
            <span class="text-brand-500">{{ '★'.repeat(r.rating) }}</span>
            <span class="text-xs text-zinc-400">{{ r.product }}</span>
          </div>
          <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">«{{ r.text }}»</p>
          <p class="mt-3 text-sm font-semibold">{{ r.name }}</p>
        </div>
      </figure>
    </div>
  </SectionShell>
</template>

<script setup>
import SectionShell from '../ui/SectionShell.vue'
import { reviews } from '../../data/home'
</script>