<template>
  <div class="h-full w-full">
    <img
      v-if="src && !failed"
      :src="src"
      :alt="alt"
      class="h-full w-full object-cover"
      loading="lazy"
      @error="failed = true"
    />
    <div v-else class="flex h-full w-full items-center justify-center text-4xl">img</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
})

const failed = ref(false)
</script>