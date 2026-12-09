<template>
    <div :initial="{ opacity: 0 }" :visible="{ opacity: 1 }" :duration="400"
        class="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <Breadcrumbs :crumbs="crumbs" />
        <h1 class="font-display text-3xl font-bold">{{ title }}</h1>

        <div class="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
            <!-- Фильтры -->
            <aside class="space-y-8">
                <div>
                    <p class="font-bold">Категории</p>
                    <div class="mt-3 flex flex-col gap-1">
                        <RouterLink to="/catalog" class="rounded-lg px-2 py-1.5 text-sm"
                            :class="activeCategory ? 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white' : 'font-semibold text-brand-500'">
                            Все товары
                        </RouterLink>
                        <RouterLink v-for="c in catalogCategories" :key="c.to" :to="c.to"
                            class="rounded-lg px-2 py-1.5 text-sm"
                            :class="activeCategory === categoryKey(c.to) ? 'font-semibold text-brand-500' : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white'">
                            {{ c.title }}
                        </RouterLink>
                    </div>
                </div>

                <div>
                    <p class="font-bold">Цена до {{ formatPrice(maxPrice) }}</p>
                    <input v-model.number="maxPrice" type="range" :min="minPrice" :max="absoluteMax"
                        class="mt-3 w-full accent-brand-500" />
                </div>

                <div>
                    <p class="font-bold">Бренд</p>
                    <div class="mt-3 space-y-2">
                        <label v-for="b in brands" :key="b"
                            class="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                            <input v-model="selectedBrands" type="checkbox" :value="b" class="accent-brand-500" />
                            {{ b }}
                        </label>
                    </div>
                </div>
            </aside>

            <!-- Товары -->
            <div>
                <div class="mb-6 flex items-center justify-between gap-4">
                    <p class="text-sm text-zinc-500">{{ filtered.length }} товаров</p>
                    <select v-model="sort"
                        class="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-graphite-800">
                        <option value="popular">По популярности</option>
                        <option value="price-asc">Сначала дешевле</option>
                        <option value="price-desc">Сначала дороже</option>
                        <option value="rating">По рейтингу</option>
                    </select>
                </div>

                <div v-if="filtered.length" class="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                    <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
                </div>
                <div v-else class="py-20 text-center text-zinc-500">Ничего не найдено</div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../data/products'
import { catalogCategories } from '../data/navigation'
import ProductCard from '../components/ui/ProductCard.vue'
import { formatPrice } from '../utils/format'
import Breadcrumbs from '../components/ui/Breadcrumbs.vue'

const route = useRoute()

const activeCategory = computed(() => route.params.category || null)
const categoryKey = (to) => to.split('/').pop()

const title = computed(() => {
    const c = catalogCategories.find((c) => categoryKey(c.to) === activeCategory.value)
    return c ? c.title : 'Каталог'
})

const crumbs = computed(() => {
  if (!activeCategory.value) return [{ label: 'Каталог' }]
  return [
    { label: 'Каталог', to: '/catalog' },
    { label: title.value },
  ]
})

const brands = computed(() => [...new Set(products.map((p) => p.brand))].sort())

const minPrice = Math.min(...products.map((p) => p.price))
const absoluteMax = Math.max(...products.map((p) => p.price))

const maxPrice = ref(absoluteMax)
const selectedBrands = ref([])
const inStockOnly = ref(false)
const sort = ref('popular')

const filtered = computed(() => {
    let list = products.filter((p) => {
        if (activeCategory.value && p.category !== activeCategory.value) return false
        if (selectedBrands.value.length && !selectedBrands.value.includes(p.brand)) return false
        if (p.price > maxPrice.value) return false
        if (inStockOnly.value && !p.inStock) return false
        return true
    })

    list = [...list]
    if (sort.value === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (sort.value === 'price-desc') list.sort((a, b) => b.price - a.price)
    else list.sort((a, b) => b.rating - a.rating)

    return list
})
</script>