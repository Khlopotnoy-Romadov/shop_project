<template>
  <Teleport to="body">
    <div class="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center">
      <Transition name="toast">
        <div
          v-if="visible"
          class="rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-lg dark:bg-white dark:text-zinc-900"
        >
          {{ message }}
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<script setup>
import { useToast } from '../../composables/useToast'
const { message, visible } = useToast()
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>