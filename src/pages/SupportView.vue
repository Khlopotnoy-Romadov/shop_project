<template>
  <div class="mx-auto max-w-3xl px-4 py-10 lg:px-8">
    <h1 class="font-display text-3xl font-bold">Поддержка</h1>

    <div class="mt-6 rounded-2xl border border-zinc-200 p-6 dark:border-white/10">
      <p class="font-display text-lg font-bold">Связаться с нами</p>
      <p class="mt-2 text-sm text-zinc-500">Отвечаем в будни с 10:00 до 19:00</p>
      <div class="mt-4 space-y-2 text-sm">
        <p><a href="tel:+79652472535" class="text-brand-500 hover:underline">8 (800) 555-35-35</a></p>
        <p><a href="mailto:help@shop.ru" class="text-brand-500 hover:underline">help@shop.ru</a></p>
      </div>
    </div>

    <h2 class="mt-10 font-display text-2xl font-bold">Частые вопросы</h2>
    <div class="mt-4 space-y-3">
      <details v-for="q in faq" :key="q.q" class="rounded-2xl border border-zinc-200 p-4 dark:border-white/10">
        <summary class="cursor-pointer font-semibold">{{ q.q }}</summary>
        <p class="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{{ q.a }}</p>
      </details>
    </div>
  </div>
</template>

<script setup>
const faq = [
  { q: 'Как оформить доставку?', a: 'Доставка по всей России, 1–3 дня. Курьером или в пункт выдачи.' },
  { q: 'Сколько длится гарантия?', a: 'Гарантия 12 месяцев на все товары из каталога.' },
  { q: 'Можно ли вернуть товар?', a: 'Да, в течение 14 дней, если товар не был в использовании.' }
]
</script>