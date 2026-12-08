<template>
  <SectionShell
    title="Готовые сетапы"
    subtitle="Собранные столы под задачу"
    :link="{ to: '/collections', label: 'Все наборы' }"
  >
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <RouterLink
        v-for="s in setups"
        :key="s.id"
        to="/collections"
        class="block overflow-hidden rounded-2xl border border-zinc-200 transition hover:border-brand-500 dark:border-white/10"
      >
        <div class="grid aspect-video place-items-center bg-zinc-100 text-5xl dark:bg-white/5">пк</div>

        <div class="p-4">
          <h3 class="font-display font-bold">{{ s.name }}</h3>
          <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{{ s.desc }}</p>
          <p class="mt-3 font-display font-bold">
            {{ s.price }} <span class="text-sm font-normal text-zinc-400">за набор</span>
          </p>
        </div>
      </RouterLink>
    </div>
  </SectionShell>
</template>

<script setup>
import SectionShell from '../ui/SectionShell.vue'
import { setups } from '../../data/home'
</script>