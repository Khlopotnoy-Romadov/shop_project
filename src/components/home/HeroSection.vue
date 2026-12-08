<template>
  <section class="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 py-24 text-center">
    <h1
      v-motion
      :initial="{ opacity: 0, y: 40 }"
      :visible="{ opacity: 1, y: 0 }"
      :duration="600"
      class="font-display text-4xl font-bold sm:text-6xl"
    >
      Периферия <span class="text-brand-500">под твою игру</span>
    </h1>
    <p class="mt-4 max-w-xl text-zinc-500 dark:text-zinc-400">
      Здесь будет приветственная секция
    </p>
  </section>
</template>