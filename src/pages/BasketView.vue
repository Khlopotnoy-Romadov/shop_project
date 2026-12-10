<template>
  <div class="mx-auto max-w-4xl px-4 py-10 lg:px-8">
    <h1 class="font-display text-3xl font-bold">Корзина</h1>

    <template v-if="basket.detailed.length">
      <ul class="mt-6 divide-y divide-zinc-200 dark:divide-white/10">
        <li v-for="it in basket.detailed" :key="it.setId || it.product.id" class="flex items-center gap-4 py-4">
          <!-- обычный товар -->
          <template v-if="it.product">
            <div class="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-zinc-100 dark:bg-white/5">
              <ProductImage :src="it.product.image" :alt="it.product.name" />
            </div>
            <div class="flex-1">
              <RouterLink :to="'/product/' + it.product.id" class="font-semibold hover:text-brand-500">{{ it.product.name }}</RouterLink>
              <p class="mt-1 text-sm text-zinc-500">{{ formatPrice(it.product.price) }}</p>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="h-8 w-8 rounded-lg border border-zinc-200 dark:border-white/10" @click="basket.dec(it.product.id)">−</button>
              <span class="w-8 text-center">{{ it.qty }}</span>
              <button type="button" class="h-8 w-8 rounded-lg border border-zinc-200 dark:border-white/10" @click="basket.inc(it.product.id)">+</button>
            </div>
            <div class="w-24 text-right font-display font-bold">{{ formatPrice(it.lineTotal) }}</div>
            <button type="button" class="text-zinc-400 hover:text-brand-500" @click="basket.remove(it.product.id)">✕</button>
          </template>

          <!-- набор -->
          <template v-else>
            <div class="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-zinc-100 text-3xl dark:bg-white/5">🎁</div>
            <div class="flex-1">
              <p class="font-semibold">{{ it.name }}</p>
              <p class="mt-1 text-xs text-zinc-500">{{ it.products.map((p) => p.name).join(' · ') }}</p>
              <p class="mt-1 text-sm">
                <span class="text-zinc-400 line-through">{{ formatPrice(it.fullPrice) }}</span>
                <span class="ml-2 font-semibold text-brand-500">{{ formatPrice(it.lineTotal / it.qty) }}</span>
              </p>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" class="h-8 w-8 rounded-lg border border-zinc-200 dark:border-white/10" @click="basket.decSet(it.setId)">−</button>
              <span class="w-8 text-center">{{ it.qty }}</span>
              <button type="button" class="h-8 w-8 rounded-lg border border-zinc-200 dark:border-white/10" @click="basket.incSet(it.setId)">+</button>
            </div>
            <div class="w-24 text-right font-display font-bold">{{ formatPrice(it.lineTotal) }}</div>
            <button type="button" class="text-zinc-400 hover:text-brand-500" @click="basket.removeSet(it.setId)">✕</button>
          </template>
        </li>
      </ul>

      <div class="mt-6 flex flex-col gap-3 rounded-2xl border border-zinc-200 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div class="text-sm text-zinc-500">Товаров: {{ basket.totalQty }}</div>
        <div class="font-display text-xl font-bold">Итого: {{ formatPrice(basket.total) }}</div>
        <button type="button" class="rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white hover:bg-brand-600">Оформить заказ</button>
      </div>
    </template>

    <div v-else class="mt-16 text-center">
      <p class="text-zinc-500">Корзина пуста</p>
      <RouterLink to="/catalog" class="mt-4 inline-block text-brand-500 hover:underline">В каталог</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { useBasketStore } from '../stores/basket'
import { formatPrice } from '../utils/format'
import ProductImage from '../components/ui/ProductImage.vue'

const basket = useBasketStore()
</script>