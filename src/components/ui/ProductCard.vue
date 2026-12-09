<template>
    <RouterLink :to="'/product/' + product.id"
        class="block rounded-2xl border border-zinc-200 p-4 transition hover:border-brand-500 dark:border-white/10">
        <div class="relative aspect-square overflow-hidden rounded-xl bg-zinc-100 dark:bg-white/5">
            <ProductImage :src="product.image" :alt="product.name" />
            <span v-if="badge"
                class="absolute left-2 top-2 rounded-md bg-brand-500 px-2 py-0.5 text-xs font-semibold text-white">
                {{ badge }}
            </span>
        </div>

        <h3 class="mt-4 font-semibold">{{ product.name }}</h3>
        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{{ product.desc }}</p>

        <div class="mt-3 flex items-center justify-between">
            <span class="font-display font-bold">{{ displayPrice }}</span>
            <span v-if="product.rating" class="text-sm text-zinc-500">★ {{ product.rating }}</span>
        </div>
    </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { formatPrice } from '../../utils/format'
import ProductImage from './ProductImage.vue'

const props = defineProps({
    product: { type: Object, required: true },
    badge: { type: String, default: '' },
})

const displayPrice = computed(() => {
    const p = props.product.price
    return typeof p === 'number' ? formatPrice(p) : p
})
</script>