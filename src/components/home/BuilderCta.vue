<template>
  <section class="mx-auto max-w-7xl px-4 py-16 lg:px-8">
    <div
      v-motion
      :initial="{ opacity: 0, y: 30 }"
      :visible="{ opacity: 1, y: 0 }"
      :duration="500"
      class="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-500 p-8 text-white sm:p-12"
    >
      <div class="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <h2 class="font-display text-3xl font-bold sm:text-4xl">Собери свой сетап</h2>
          <p class="mt-3 max-w-lg text-white/80">
            Выбери мышь, клавиатуру, гарнитуру, ковёр и микрофон — получи скидку 10% за покупку набором.
          </p>
          <div class="mt-6 flex flex-wrap gap-2 text-sm">
            <span v-for="s in steps" :key="s" class="rounded-full bg-white/15 px-3 py-1">{{ s }}</span>
          </div>
        </div>

        <RouterLink
          to="/setup-builder"
          class="shrink-0 rounded-xl bg-white px-6 py-3.5 font-semibold text-brand-600 transition hover:bg-zinc-100"
        >
          Открыть конструктор →
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = ['Мышь', 'Клавиатура', 'Гарнитура', 'Ковёр', 'Микрофон']
</script>