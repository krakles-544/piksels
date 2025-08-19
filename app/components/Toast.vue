<template>
  <transition name="fade">
    <div
      v-if="visible"
      class="fixed bottom-6 right-6 bg-dark-card text-dark-text px-6 py-3 rounded-xl shadow-card border border-brand"
    >
      <i class="mdi mdi-check-circle text-brand mr-2"></i>
      {{ message }}
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  message: string
  show: boolean
}>()

const visible = ref(props.show)

watch(
  () => props.show,
  (val) => {
    visible.value = val
    if (val) {
      setTimeout(() => {
        visible.value = false
      }, 3000) // auto-hide after 3s
    }
  }
)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
