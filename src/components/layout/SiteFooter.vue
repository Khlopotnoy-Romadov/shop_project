<template>
  <footer class="border-t border-zinc-200 dark:border-white/10">
    <div class="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span class="font-display text-xl font-bold">SHOP</span>
          <p class="mt-3 text-sm text-zinc-500 dark:text-zinc-400">Игровая периферия: мыши, клавиатуры, гарнитуры.</p>
        </div>

        <div>
          <p class="font-bold">Каталог</p>
          <ul class="mt-3 space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
            <li v-for="c in catalogCategories" :key="c.to">
              <RouterLink :to="c.to" class="hover:text-zinc-900 dark:hover:text-white">{{ c.title }}</RouterLink>
            </li>
          </ul>
        </div>

        <div>
          <p class="font-bold">Покупателям</p>
          <ul class="mt-3 space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
            <li><RouterLink to="/shipping" class="hover:text-zinc-900 dark:hover:text-white">Доставка</RouterLink></li>
            <li><RouterLink to="/warranty" class="hover:text-zinc-900 dark:hover:text-white">Гарантия</RouterLink></li>
            <li><RouterLink to="/support" class="hover:text-zinc-900 dark:hover:text-white">Поддержка</RouterLink></li>
          </ul>
        </div>

        <div>
          <p class="font-bold">Бренд</p>
          <ul class="mt-3 space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
            <li><RouterLink to="/about" class="hover:text-zinc-900 dark:hover:text-white">О бренде</RouterLink></li>
            <li><RouterLink to="/blog" class="hover:text-zinc-900 dark:hover:text-white">Блог</RouterLink></li>
            <li><RouterLink to="/collections" class="hover:text-zinc-900 dark:hover:text-white">Коллекции</RouterLink></li>
          </ul>
        </div>
      </div>

      <div class="mt-10 border-t border-zinc-200 pt-6 text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
        {{ new Date().getFullYear() }} SHOP
      </div>
    </div>
  </footer>
</template>

<script setup>
import { catalogCategories } from '../../data/navigation'
</script>