<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
  >
    <div class="bg-dark-card text-dark-text rounded-2xl shadow-card w-full max-w-md p-6 relative">
      <!-- Close Button -->
      <button
        class="absolute top-4 right-4 text-dark-muted hover:text-brand"
        @click="$emit('close')"
      >
        <i class="mdi mdi-close text-2xl"></i>
      </button>

      <h2 class="text-2xl font-bold mb-4">Your Cart</h2>

      <!-- Cart Items -->
      <div v-if="cartItems.length > 0" class="space-y-4 max-h-64 overflow-y-auto pr-2">
        <div
          v-for="item in cartItems"
          :key="item.id"
          class="flex items-center gap-4 bg-dark-bg p-3 rounded-lg"
        >
          <img :src="item.image" :alt="item.title" class="w-16 h-16 object-cover rounded-lg" />
          <div class="flex-1">
            <p class="font-semibold">{{ item.title }}</p>
            <p class="text-sm text-dark-muted">
              {{ formatKES(item.price) }} × {{ item.quantity }}
            </p>
            <p class="text-brand font-bold">
              {{ formatKES(item.price * item.quantity) }}
            </p>
          </div>
          <button
            class="text-red-500 hover:text-red-700"
            @click="$emit('remove-item', item.id)"
          >
            <i class="mdi mdi-delete"></i>
          </button>
        </div>
      </div>

      <p v-else class="text-dark-muted text-center py-6">Your cart is empty.</p>

      <!-- Footer (Total + Actions) -->
      <div v-if="cartItems.length > 0" class="mt-6 border-t border-dark-muted pt-4">
        <div class="flex justify-between font-bold text-lg mb-4">
          <span>Total:</span>
          <span>{{ formatKES(total) }}</span>
        </div>

        <div class="flex gap-3">
          <!-- Call -->
          <a
            :href="`tel:${contactNumber}`"
            class="flex-1 bg-brand text-dark-bg font-semibold py-2 rounded-lg text-center hover:bg-brand-dark transition"
          >
            <i class="mdi mdi-phone"></i> Call
          </a>

          <!-- WhatsApp -->
          <a
            :href="`https://wa.me/${contactNumber.replace(/[^0-9]/g, '')}?text=Hi%2C%20I%27m%20interested%20in%20the%20items%20in%20my%20cart.`"
            target="_blank"
            class="flex-1 bg-green-600 text-white font-semibold py-2 rounded-lg text-center hover:bg-green-700 transition"
          >
            <i class="mdi mdi-whatsapp"></i> WhatsApp
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Props
const props = defineProps<{
  isOpen: boolean
  cartItems: { id: number; title: string; image: string; price: number; quantity: number }[]
  contactNumber: string
}>()

// Emits
defineEmits(['close', 'remove-item'])

// Format KES
const formatKES = (amount: number) =>
  new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount)

// Total Price (including quantity)
const total = computed(() =>
  props.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
)
</script>
