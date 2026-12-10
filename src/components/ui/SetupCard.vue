<template>
  <div class="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10">
    <RouterLink :to="'/set/' + set.id" class="block">
      <div class="grid aspect-video grid-cols-4 gap-1 bg-zinc-100 p-2 dark:bg-white/5">
        <div v-for="p in products" :key="p.id" class="overflow-hidden rounded-lg bg-white dark:bg-graphite-800">
          <ProductImage :src="p.image" :alt="p.name" />
        </div>
      </div>
    </RouterLink>

    <div class="flex flex-1 flex-col p-4">
      <RouterLink :to="'/set/' + set.id" class="font-display font-bold hover:text-brand-500">{{ set.name }}</RouterLink>
      <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{{ set.desc }}</p>

      <ul class="mt-3 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
        <li v-for="p in products" :key="p.id">• {{ p.name }}</li>
      </ul>

      <div class="mt-auto pt-4">
        <p class="flex items-baseline gap-2">
          <span class="text-sm text-zinc-400 line-through">{{ formatPrice(fullPrice) }}</span>
          <span class="font-display text-lg font-bold text-brand-500">{{ formatPrice(total) }}</span>
        </p>
        <div class="mt-3 flex gap-2">
          <RouterLink
            :to="'/set/' + set.id"
            class="flex-1 rounded-xl border border-zinc-200 px-4 py-2 text-center text-sm font-semibold hover:border-brand-500 dark:border-white/10"
          >
            Подробнее
          </RouterLink>
          <button
            type="button"
            class="flex-1 rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
            @click="addToBasket"
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatPrice } from '../../utils/format'
import { setProducts, setFullPrice, setTotal } from '../../data/sets'
import { useBasketStore } from '../../stores/basket'
import { useToast } from '../../composables/useToast'
import ProductImage from './ProductImage.vue'

const props = defineProps({
  set: { type: Object, required: true },
})

const basket = useBasketStore()
const toast = useToast()

const products = computed(() => setProducts(props.set))
const fullPrice = computed(() => setFullPrice(props.set))
const total = computed(() => setTotal(props.set))

function addToBasket() {
  basket.addSet(props.set.name, props.set.productIds)
  toast.show('Набор добавлен в корзину')
}
</script>