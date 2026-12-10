<template>
  <header
    class="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-graphite-900/80">
    <div class="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:px-8">

      <button class="text-xl lg:hidden" @click="menuOpen = true">☰</button>

      <RouterLink to="/" class="font-display text-xl font-bold">SHOP</RouterLink>

      <!-- меню пк -->
      <nav class="hidden items-center gap-1 lg:flex">
        <div class="relative" @mouseenter="catalogOpen = true" @mouseleave="catalogOpen = false">
          <button class="px-3 py-2 text-sm hover:text-brand-500" @click="catalogOpen = !catalogOpen">
            Каталог ▾
          </button>

          <Transition name="cat">
            <div v-if="catalogOpen" class="absolute left-0 top-full w-64 pt-2">
              <div
                class="rounded-xl border border-zinc-200 bg-white p-2 shadow-lg dark:border-white/10 dark:bg-graphite-800">
                <RouterLink v-for="c in catalogCategories" :key="c.to" :to="c.to"
                  class="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5"
                  @click="catalogOpen = false">
                  {{ c.title }}
                </RouterLink>
              </div>
            </div>
          </Transition>
        </div>

        <RouterLink v-for="item in mainNav" :key="item.to" :to="item.to" class="px-3 py-2 text-sm hover:text-brand-500">
          {{ item.title }}
        </RouterLink>
      </nav>

      <!-- Действия -->
      <div class="ml-auto flex items-center gap-1">
        <RouterLink to="/basket"
          class="hidden rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white sm:block">Корзина
          <span v-if="basket.totalQty"
            class="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-amber-600">
            {{ basket.totalQty }}
          </span>
        </RouterLink>
        <RouterLink to="/login"
          class="hidden rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white sm:block">Войти</RouterLink>
        <ThemeToggle />
      </div>
    </div>

  </header>
  <!-- меню мобилка -->
  <div v-if="menuOpen" class="fixed inset-0 z-50 lg:hidden">
    <div class="absolute inset-0 bg-black/50" @click="menuOpen = false"></div>
    <div class="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-white p-4 dark:bg-graphite-800">
      <div class="mb-3 flex items-center justify-between">
        <span class="font-display text-lg font-bold">SHOP</span>
        <button class="text-xl" @click="menuOpen = false">✕</button>
      </div>

      <p class="px-3 py-2 text-xs uppercase text-zinc-400">Каталог</p>
      <RouterLink v-for="c in catalogCategories" :key="c.to" :to="c.to"
        class="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5" @click="menuOpen = false">
        {{ c.title }}
      </RouterLink>

      <div class="my-3 h-px bg-zinc-200 dark:bg-white/10"></div>

      <RouterLink v-for="item in mainNav" :key="item.to" :to="item.to"
        class="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-white/5" @click="menuOpen = false">
        {{ item.title }}
      </RouterLink>

      <div class="my-3 h-px bg-zinc-200 dark:bg-white/10"></div>

      <RouterLink to="/basket"
        class="block rounded-lg bg-amber-500 px-3 py-2.5 text-center text-sm font-semibold text-white"
        @click="menuOpen = false">
        Корзина
        <span v-if="basket.totalQty"
          class="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-amber-600">
          {{ basket.totalQty }}
        </span>
      </RouterLink>

      <RouterLink to="/login"
        class="mt-2 block rounded-lg bg-brand-500 px-3 py-2.5 text-center text-sm font-semibold text-white"
        @click="menuOpen = false">
        Войти
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { mainNav, catalogCategories } from '../../data/navigation'
import ThemeToggle from './ThemeToggle.vue'
import { useBasketStore } from '../../stores/basket'

const basket = useBasketStore()
const catalogOpen = ref(false)
const menuOpen = ref(false)
</script>
<style scoped>
.cat-enter-active,
.cat-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.cat-enter-from,
.cat-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>