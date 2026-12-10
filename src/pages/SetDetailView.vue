<template>
  <div class="mx-auto max-w-5xl px-4 py-10 lg:px-8">
    <template v-if="set">
      <RouterLink to="/collections" class="text-sm text-zinc-500 hover:text-brand-500">← Все наборы</RouterLink>

      <div class="mt-6 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <h1 class="font-display text-3xl font-bold">{{ set.name }}</h1>
          <p class="mt-2 text-zinc-500 dark:text-zinc-400">{{ set.desc }}</p>

          <ul class="mt-6 divide-y divide-zinc-200 dark:divide-white/10">
            <li v-for="p in products" :key="p.id" class="flex items-center gap-4 py-4">
              <RouterLink :to="'/product/' + p.id" class="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-zinc-100 dark:bg-white/5">
                <ProductImage :src="p.image" :alt="p.name" />
              </RouterLink>

              <div class="flex-1">
                <RouterLink :to="'/product/' + p.id" class="font-semibold hover:text-brand-500">{{ p.name }}</RouterLink>
                <p class="mt-0.5 text-sm text-zinc-500">{{ p.desc }}</p>
              </div>

              <div class="w-24 text-right font-display font-bold">{{ formatPrice(p.price) }}</div>
              <button
                type="button"
                class="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm hover:border-brand-500 dark:border-white/10"
                @click="addProduct(p)"
              >
                В корзину
              </button>
            </li>
          </ul>
        </div>

        <aside class="h-fit rounded-2xl border border-zinc-200 p-5 dark:border-white/10">
          <p class="font-display text-lg font-bold">{{ set.name }}</p>
          <p class="mt-2 text-sm text-zinc-500">{{ products.length }} товара в наборе</p>

          <div class="mt-4 space-y-2 border-t border-zinc-200 pt-4 dark:border-white/10">
            <div class="flex justify-between text-sm text-zinc-500">
              <span>Скидка за набор</span>
              <span>−10%</span>
            </div>
            <div class="flex justify-between font-display font-bold">
              <span>Итого</span>
              <span>
                <span class="mr-2 text-sm font-normal text-zinc-400 line-through">{{ formatPrice(fullPrice) }}</span>
                {{ formatPrice(total) }}
              </span>
            </div>
          </div>

          <button
            type="button"
            class="mt-4 w-full rounded-xl bg-brand-500 px-4 py-3 font-semibold text-white hover:bg-brand-600"
            @click="addSet"
          >
            Добавить набор в корзину
          </button>
        </aside>
      </div>
    </template>

    <div v-else class="py-24 text-center">
      <h1 class="font-display text-2xl font-bold">Набор не найден</h1>
      <RouterLink to="/collections" class="mt-4 inline-block text-brand-500 hover:underline">Все наборы</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { SETS, setProducts, setFullPrice, setTotal } from '../data/sets'
import { formatPrice } from '../utils/format'
import { useBasketStore } from '../stores/basket'
import { useToast } from '../composables/useToast'
import ProductImage from '../components/ui/ProductImage.vue'

const route = useRoute()
const basket = useBasketStore()
const toast = useToast()

const set = computed(() => SETS.find((s) => s.id === route.params.id) || null)
const products = computed(() => (set.value ? setProducts(set.value) : []))
const fullPrice = computed(() => (set.value ? setFullPrice(set.value) : 0))
const total = computed(() => (set.value ? setTotal(set.value) : 0))

function addProduct(p) {
  basket.add(p.id)
  toast.show('Товар добавлен в корзину')
}

function addSet() {
  basket.addSet(set.value.name, set.value.productIds)
  toast.show('Набор добавлен в корзину')
}
</script>