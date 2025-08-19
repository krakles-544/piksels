<template>
  <div class="relative w-full max-w-md">
    <input
      type="text"
      v-model="query"
      @input="$emit('search', query)"
      placeholder="Search mirrors..."
      class="w-full rounded-xl bg-dark-card text-dark-text px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
    />
    <i class="mdi mdi-magnify absolute right-3 top-2.5 text-dark-muted"></i>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const query = ref('')
</script>
