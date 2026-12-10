<template>
  <SectionShell
    title="Готовые сетапы"
    subtitle="Собранные столы под задачу — дешевле на 10%"
    :link="{ to: '/collections', label: 'Все наборы' }"
  >
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SetupCard v-for="s in SETS" :key="s.id" :set="s" />
    </div>
  </SectionShell>
</template>

<script setup>
import SectionShell from '../ui/SectionShell.vue'
import SetupCard from '../ui/SetupCard.vue'
import { SETS } from '../../data/sets'
</script>