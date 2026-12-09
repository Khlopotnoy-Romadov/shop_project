<template>
  <SectionShell
    title="Готовые сетапы"
    subtitle="Собранные столы под задачу"
    :link="{ to: '/collections', label: 'Все наборы' }"
  >
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SetupCard v-for="s in setups" :key="s.id" :setup="s" />
    </div>
  </SectionShell>
</template>

<script setup>
import SectionShell from '../ui/SectionShell.vue'
import SetupCard from '../ui/SetupCard.vue'
import { setups } from '../../data/home'
</script>