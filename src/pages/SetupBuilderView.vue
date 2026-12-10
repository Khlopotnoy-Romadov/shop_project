<template>
  <div class="mx-auto max-w-7xl px-4 py-10 lg:px-8">
    <h1 class="font-display text-3xl font-bold">Конструктор сетапа</h1>
    <p class="mt-2 text-zinc-500 dark:text-zinc-400">Выбери устройства — посчитаем сумму</p>

    <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
      <div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="(s, i) in steps"
            :key="s.key"
            type="button"
            class="rounded-lg px-3 py-1.5 text-sm"
            :class="i === current ? 'bg-brand-500 text-white' : 'bg-zinc-100 text-zinc-600 dark:bg-white/5 dark:text-zinc-300'"
            @click="current = i"
          >
            {{ s.label }}
          </button>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          <button
            v-for="p in currentProducts"
            :key="p.id"
            type="button"
            class="rounded-2xl border p-3 text-left transition"
            :class="selected[step.key]?.id === p.id ? 'border-brand-500 ring-1 ring-brand-500' : 'border-zinc-200 hover:border-brand-500 dark:border-white/10'"
            @click="select(p)"
          >
            <div class="grid aspect-square place-items-center rounded-xl bg-zinc-100 text-4xl dark:bg-white/5">
              <ProductImage :src="p.image" :alt="p.name" />
            </div>
            <p class="mt-2 text-sm font-semibold">{{ p.name }}</p>
            <p class="text-sm text-brand-500">{{ formatPrice(p.price) }}</p>
          </button>
        </div>

        <div class="mt-6 flex items-center gap-3">
          <button type="button" class="rounded-lg border border-zinc-200 px-4 py-2 text-sm disabled:opacity-40 dark:border-white/10" :disabled="current === 0" @click="current--">← Назад</button>
          <button type="button" class="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40" :disabled="current === steps.length - 1" @click="current++">Далее →</button>
        </div>
      </div>

      <aside class="h-fit rounded-2xl border border-zinc-200 p-5 dark:border-white/10">
        <p class="font-display text-lg font-bold">Твой сетап</p>
        <ul class="mt-4 space-y-3 text-sm">
          <li v-for="s in steps" :key="s.key" class="flex justify-between gap-2">
            <span class="text-zinc-500">{{ s.label }}</span>
            <span class="text-right">{{ selected[s.key] ? selected[s.key].name : '—' }}</span>
          </li>
        </ul>

        <div class="mt-5 space-y-2 border-t border-zinc-200 pt-4 dark:border-white/10">
          <div class="flex justify-between text-sm text-zinc-500">
            <span>Скидка за набор</span>
            <span>−10%</span>
          </div>
          <div class="flex justify-between font-display font-bold">
            <span>Итого</span>
            <span>
              <span v-if="fullTotal > total" class="mr-2 text-sm font-normal text-zinc-400 line-through">{{ formatPrice(fullTotal) }}</span>
              {{ formatPrice(total) }}
            </span>
          </div>
        </div>

        <button
          type="button"
          class="mt-4 w-full rounded-xl bg-brand-500 px-4 py-3 font-semibold text-white hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!selectedIds.length"
          @click="addSetToBasket"
        >
          Добавить набор в корзину
        </button>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { products } from '../data/products'
import { formatPrice } from '../utils/format'
import { useBasketStore } from '../stores/basket'
import { useToast } from '../composables/useToast'
import { SET_DISCOUNT } from '../data/sets'
import ProductImage from '../components/ui/ProductImage.vue'

const steps = [
  { key: 'mice', label: 'Мышь' },
  { key: 'keyboards', label: 'Клавиатура' },
  { key: 'headsets', label: 'Гарнитура' },
  { key: 'mouse-pads', label: 'Ковёр' },
  { key: 'microphones', label: 'Микрофон' },
]

const current = ref(0)
const selected = reactive({
  mice: null,
  keyboards: null,
  headsets: null,
  'mouse-pads': null,
  microphones: null,
})

const basket = useBasketStore()
const toast = useToast()

const step = computed(() => steps[current.value])
const currentProducts = computed(() => products.filter((p) => p.category === step.value.key))

const selectedIds = computed(() => steps.map((s) => selected[s.key]).filter(Boolean).map((p) => p.id))

const fullTotal = computed(() => steps.reduce((sum, s) => sum + (selected[s.key] ? selected[s.key].price : 0), 0))

const total = computed(() => Math.round(fullTotal.value * (1 - SET_DISCOUNT)))

function select(p) {
  selected[step.value.key] = p
  if (current.value < steps.length - 1) current.value++
}

function addSetToBasket() {
  basket.addSet('Мой сетап', selectedIds.value)
  toast.show('Набор добавлен в корзину')
}
</script>