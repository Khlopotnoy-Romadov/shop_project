<template>
  <div
    class="min-h-screen bg-white text-zinc-900 transition-colors duration-300 dark:bg-graphite-900 dark:text-zinc-100"
  >
    <SiteHeader />
    <main>
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteHeader from '../components/layout/SiteHeader.vue'
import SiteFooter from '../components/layout/SiteFooter.vue'
</script>