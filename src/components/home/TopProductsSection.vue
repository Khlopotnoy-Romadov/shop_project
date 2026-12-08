<template>
  <SectionShell
    title="Топ лучших товаров"
    subtitle="Выбор покупателей по рейтингу"
    :link="{ to: '/catalog', label: 'Весь каталог' }"
  >
    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <ProductCard v-for="(p, i) in topProducts" :key="p.id" :product="p" :badge="'Топ ' + Number(i + 1)" />
    </div>
  </SectionShell>
</template>

<script setup>
import SectionShell from '../ui/SectionShell.vue'
import ProductCard from '../ui/ProductCard.vue'
import { topProducts } from '../../data/home'
</script>