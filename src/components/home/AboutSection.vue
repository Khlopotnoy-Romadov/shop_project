<template>
  <section class="mx-auto max-w-7xl px-4 py-20 text-center lg:px-8">
    <h1
      v-motion
      :initial="{ opacity: 0, y: 30 }"
      :visible="{ opacity: 1, y: 0 }"
      :duration="600"
      class="font-display text-4xl font-bold sm:text-6xl"
    >
      Периферия <span class="text-brand-500">под твою игру</span>
    </h1>
    <p class="mx-auto mt-4 max-w-2xl text-zinc-500 dark:text-zinc-400">
      Магазин игровой периферии: мыши, клавиатуры, гарнитуры и микрофоны. Соберём сетап под твой стиль игры и бюджет.
    </p>

    <div class="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
      <div>
        <p class="font-display text-3xl font-bold">108</p>
        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">моделей</p>
      </div>
      <div>
        <p class="font-display text-3xl font-bold">156 828</p>
        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">оценок</p>
      </div>
      <div>
        <p class="font-display text-3xl font-bold">4,8</p>
        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">средняя оценка</p>
      </div>
      <div>
        <p class="font-display text-3xl font-bold">4 055</p>
        <p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">фото покупателей</p>
      </div>
    </div>
  </section>
</template>