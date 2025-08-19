<template>
  <div
    class="bg-dark-card shadow-card rounded-xl overflow-hidden hover:shadow-lg transition"
    @click="$emit('click')"
  >
    <img :src="mirror.image" :alt="mirror.title" class="w-full h-60 object-cover" />
    <div class="p-4 space-y-2">
      <h3 class="text-dark-text font-semibold">{{ mirror.title }}</h3>
      <p class="text-brand font-bold">{{ formatKES(mirror.price) }}</p>

      <!-- Add to Cart button -->
      <button
        class="mt-2 w-full bg-brand text-dark-bg font-semibold py-2 rounded-lg hover:bg-brand-dark transition"
        @click.stop="$emit('add-to-cart', mirror)"
      >
        <i class="mdi mdi-cart"></i> Add to Cart
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ mirror: { id: number; title: string; image: string; price: number } }>()
defineEmits(['click', 'add-to-cart'])

// Format prices in KES
const formatKES = (amount: number) =>
  new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount)
</script>
