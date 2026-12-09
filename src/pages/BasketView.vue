<template>
  <div class="mx-auto max-w-4xl px-4 py-10 lg:px-8">
    <h1 class="font-display text-3xl font-bold">Корзина</h1>

    <template v-if="items.length">
      <ul class="mt-6 divide-y divide-zinc-200 dark:divide-white/10">
        <li v-for="it in items" :key="it.product.id" class="flex items-center gap-4 py-4">
          <div class="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-zinc-100 text-3xl dark:bg-white/5">img</div>

          <div class="flex-1">
            <RouterLink :to="'/product/' + it.product.id" class="font-semibold hover:text-brand-500">
              {{ it.product.name }}
            </RouterLink>
            <p class="mt-1 text-sm text-zinc-500">{{ formatPrice(it.product.price) }}</p>
          </div>

          <div class="flex items-center gap-2">
            <button type="button" class="h-8 w-8 rounded-lg border border-zinc-200 dark:border-white/10" @click="dec(it)">−</button>
            <span class="w-8 text-center">{{ it.qty }}</span>
            <button type="button" class="h-8 w-8 rounded-lg border border-zinc-200 dark:border-white/10" @click="inc(it)">+</button>
          </div>

          <div class="w-24 text-right font-display font-bold">{{ formatPrice(it.product.price * it.qty) }}</div>
          <button type="button" class="text-zinc-400 hover:text-brand-500" @click="remove(it)">✕</button>
        </li>
      </ul>

      <div class="mt-6 flex flex-col gap-3 rounded-2xl border border-zinc-200 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div class="text-sm text-zinc-500">Товаров: {{ totalQty }}</div>
        <div class="font-display text-xl font-bold">Итого: {{ formatPrice(total) }}</div>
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
import { ref, computed } from 'vue'
import { products } from '../data/products'
import { formatPrice } from '../utils/format'

const items = ref([
  { product: products.find((p) => p.id === 1), qty: 2 },
  { product: products.find((p) => p.id === 5), qty: 1 },
  { product: products.find((p) => p.id === 9), qty: 1 },
])

const total = computed(() => items.value.reduce((s, it) => s + it.product.price * it.qty, 0))
const totalQty = computed(() => items.value.reduce((s, it) => s + it.qty, 0))

function inc(it) {
  it.qty++
}
function dec(it) {
  it.qty = Math.max(1, it.qty - 1)
}
function remove(it) {
  items.value = items.value.filter((x) => x !== it)
}
</script>