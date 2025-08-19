<template>
  <div class="flex items-center justify-end">
    <label for="category" class="mr-2 text-dark-muted">Filter:</label>
    <select
      id="category"
      v-model="selected"
      @change="$emit('filter', selected)"
      class="px-4 py-2 rounded-xl bg-dark-card border border-dark-muted text-dark-text focus:outline-none focus:border-brand"
    >
      <option
        v-for="cat in categories"
        :key="cat"
        :value="cat"
      >
        {{ cat }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  categories: string[]
  active: string
}>()

const selected = ref(props.active)

watch(
  () => props.active,
  (val) => (selected.value = val)
)
</script>
