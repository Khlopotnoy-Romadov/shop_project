<template>
  <SectionShell
    title="Новости"
    subtitle="Анонсы, гайды и события"
    :link="{ to: '/blog', label: 'Все новости' }"
  >
    <div class="grid gap-4 md:grid-cols-3">
      <RouterLink
        v-for="n in news"
        :key="n.id"
        to="/blog"
        class="block rounded-2xl border border-zinc-200 p-5 transition hover:border-brand-500 dark:border-white/10"
      >
        <span class="text-xs font-semibold uppercase tracking-wide text-brand-500">{{ n.tag }}</span>
        <h3 class="mt-2 font-semibold">{{ n.title }}</h3>
        <p class="mt-2 text-sm text-zinc-400">{{ n.date }}</p>
      </RouterLink>
    </div>
  </SectionShell>
</template>

<script setup>
import SectionShell from '../ui/SectionShell.vue'
import { news } from '../../data/home'
</script>