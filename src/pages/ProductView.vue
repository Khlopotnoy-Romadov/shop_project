<template>
    <div :initial="{ opacity: 0 }" :visible="{ opacity: 1 }" :duration="400"
        class="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <template v-if="product">
            <Breadcrumbs :crumbs="crumbs" />

            <div class="mt-6 grid gap-10 lg:grid-cols-2">

                <div class="aspect-square overflow-hidden rounded-3xl bg-zinc-100 dark:bg-white/5">
                    <ProductImage :src="product.image" :alt="product.name" />
                </div>
                <div>
                    <h1 class="font-display text-3xl font-bold">{{ product.name }}</h1>
                    <div class="mt-2 flex items-center gap-2 text-sm text-zinc-500">
                        <span class="text-brand-500">★ {{ product.rating }}</span>
                        <span>·</span>
                        <span>{{ inStockLabel }}</span>
                    </div>

                    <p class="mt-4 font-display text-3xl font-bold">{{ formatPrice(product.price) }}</p>
                    <p class="mt-4 text-zinc-600 dark:text-zinc-300">{{ product.desc }}</p>

                    <dl class="mt-6 space-y-2 border-t border-zinc-200 pt-6 text-sm dark:border-white/10">
                        <div class="flex justify-between gap-4">
                            <dt class="text-zinc-500">Бренд</dt>
                            <dd>{{ product.brand }}</dd>
                        </div>
                        <div class="flex justify-between gap-4">
                            <dt class="text-zinc-500">Категория</dt>
                            <dd>{{ categoryTitle }}</dd>
                        </div>
                        <div class="flex justify-between gap-4">
                            <dt class="text-zinc-500">Наличие</dt>
                            <dd>{{ inStockLabel }}</dd>
                        </div>
                    </dl>

                    <button v-if="qty === 0" type="button"
                        class="mt-8 w-full rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        :disabled="!product.inStock" @click="addToCart()">
                        {{ product.inStock ? 'В корзину' : 'Нет в наличии' }}
                    </button>

                    <div v-else class="mt-8 flex items-center gap-3">
                        <div
                            class="flex items-center overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10">
                            <button type="button"
                                class="h-11 w-11 text-lg transition hover:bg-zinc-100 dark:hover:bg-white/5"
                                @click="basket.dec(product.id)">−</button>
                            <span class="w-12 text-center font-semibold">{{ qty }}</span>
                            <button type="button"
                                class="h-11 w-11 text-lg transition hover:bg-zinc-100 dark:hover:bg-white/5"
                                @click="basket.inc(product.id)">+</button>
                        </div>
                        <span class="text-sm font-medium text-green-600 dark:text-green-400">В корзине</span>
                    </div>
                </div>
            </div>

            <section class="mt-16">
                <h2 class="font-display text-2xl font-bold">Похожие товары</h2>
                <div v-if="related.length" class="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                    <ProductCard v-for="p in related" :key="p.id" :product="p" />
                </div>
                <p v-else class="mt-6 text-zinc-500">Похожих товаров нет</p>
            </section>
        </template>

        <div v-else class="py-24 text-center">
            <h1 class="font-display text-2xl font-bold">Товар не найден</h1>
            <RouterLink to="/catalog" class="mt-4 inline-block text-brand-500 hover:underline">В каталог</RouterLink>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '../data/products'
import { catalogCategories } from '../data/navigation'
import ProductCard from '../components/ui/ProductCard.vue'
import { formatPrice } from '../utils/format'
import { useBasketStore } from '../stores/basket'
import ProductImage from '../components/ui/ProductImage.vue'
import { useToast } from '../composables/useToast'
import Breadcrumbs from '../components/ui/Breadcrumbs.vue'

const basket = useBasketStore()
const qty = computed(() => (product.value ? basket.qtyOf(product.value.id) : 0))

const toast = useToast()

function addToCart() {
  basket.add(product.value.id)
  toast.show('Товар добавлен в корзину')
}

const crumbs = computed(() => {
  if (!product.value) return []
  return [
    { label: 'Каталог', to: '/catalog' },
    { label: categoryTitle.value, to: '/catalog/' + product.value.category },
    { label: product.value.name },
  ]
})

const route = useRoute()

const product = computed(() => {
    const id = Number(route.params.id)
    return products.find((p) => p.id === id) || null
})

const inStockLabel = computed(() => (product.value?.inStock ? 'В наличии' : 'Нет в наличии'))

const categoryTitle = computed(() => {
    const c = catalogCategories.find((c) => c.to.endsWith('/' + product.value?.category))
    return c ? c.title : product.value?.category || ''
})

const related = computed(() => {
    if (!product.value) return []
    return products.filter((p) => p.category === product.value.category && p.id !== product.value.id).slice(0, 4)
})
</script>