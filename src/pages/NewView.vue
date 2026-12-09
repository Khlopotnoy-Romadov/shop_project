<template>
  <div class="mx-auto max-w-7xl px-4 py-10 lg:px-8">
    <h1 class="font-display text-3xl font-bold">Новинки</h1>
    <p class="mt-2 text-zinc-500 dark:text-zinc-400">Последние поступления в каталог</p>

    <div class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
      <ProductCard v-for="p in newArrivals" :key="p.id" :product="p" badge="Новинка" />
    </div>
  </div>
</template>

<script setup>
import ProductCard from '../components/ui/ProductCard.vue'
import { newArrivals } from '../data/home'
</script>