<template>
  <div class="mx-auto flex max-w-md flex-col px-4 py-16">
    <h1 class="text-center font-display text-3xl font-bold">Вход</h1>
    <p class="mt-2 text-center text-sm text-zinc-500 dark:text-zinc-400">Войди в аккаунт, чтобы отслеживать заказы</p>

    <form class="mt-8 space-y-4" @submit.prevent>
      <div>
        <label for="email" class="text-sm font-medium">Email</label>
        <input
          id="email"
          v-model="email"
          type="email"
          placeholder="you@mail.ru"
          class="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-graphite-800"
        />
      </div>

      <div>
        <label for="password" class="text-sm font-medium">Пароль</label>
        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="••••••••"
          class="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-graphite-800"
        />
      </div>

      <button type="submit" class="w-full rounded-xl bg-brand-500 px-4 py-3 font-semibold text-white hover:bg-brand-600">
        Войти
      </button>
    </form>

    <div class="mt-6 flex justify-between text-sm">
      <a href="#" class="text-brand-500 hover:underline">Забыли пароль?</a>
      <a href="#" class="text-brand-500 hover:underline">Регистрация</a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
</script>