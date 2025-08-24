<template>
  <header class="bg-dark-card text-dark-text shadow-card">
    <div class="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
      <!-- Logo -->
      <h1 class="text-2xl font-bold text-brand">Piksels</h1>

      <!-- Search Bar -->
      <SearchBar @search="onSearch" />

      <!-- Cart Icon -->
      <div class="flex items-center gap-4 text-xl">
        <i
          class="mdi mdi-cart cursor-pointer hover:text-brand"
          @click="$emit('toggle-cart')"
        ></i>

        <!-- Badge -->
        <span
          v-if="cartCount > 0"
          class="absolute -top-0.5 -right-0.75 bg-brand text-dark-bg text-xs font-bold px-1 py-0.4 rounded-full"
        >
          {{ cartCount }}
        </span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const emit = defineEmits(['search', 'toggle-cart'])
const cart = useState<any[]>('cart', () => [])
const cartCount = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
function onSearch(query: string) {
  emit('search', query)
}
</script>
