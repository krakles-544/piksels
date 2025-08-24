<template>
  <div class="relative w-64">
    <input
      v-model="searchQuery"
      @keyup.enter="submitSearch"
      type="text"
      placeholder="Search categories..."
      class="w-full px-4 py-2 rounded-lg bg-dark-bg text-dark-text placeholder-dark-muted border border-dark-muted focus:outline-none focus:ring-2 focus:ring-brand"
    />

    <button
      @click="submitSearch"
      class="absolute right-2 top-1/2 -translate-y-1/2 text-dark-muted hover:text-brand"
    >
      <i class="mdi mdi-magnify text-xl"></i>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['search'])
const searchQuery = ref('')

function submitSearch() {
  if (searchQuery.value.trim() !== '') {
    emit('search', searchQuery.value.trim())
    searchQuery.value = ''
  }
}
</script>
