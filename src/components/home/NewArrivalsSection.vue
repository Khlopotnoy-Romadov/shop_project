<template>
  <SectionShell
    title="Новинки"
    subtitle="Что нового в каталоге"
    :link="{ to: '/new', label: 'Все новинки' }"
  >
    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <ProductCard v-for="p in newArrivals" :key="p.id" :product="p" badge="Новинка" />
    </div>
  </SectionShell>
</template>

<script setup>
import SectionShell from '../ui/SectionShell.vue'
import ProductCard from '../ui/ProductCard.vue'
import { newArrivals } from '../../data/home'
</script>