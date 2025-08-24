<template>
  <div class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
    <div class="bg-dark-card rounded-2xl p-6 max-w-lg w-full relative">
      <button @click="$emit('close')" class="absolute top-4 right-4 text-dark-muted hover:text-brand">
        <i class="mdi mdi-close text-2xl"></i>
      </button>

      <!-- Product Image -->
      <img
        :src="product.image"
        :alt="product.title"
        class="w-full max-h-[70vh] object-contain rounded-xl"
      />

      <!-- Product Info -->
      <div class="mt-4">
        <h2 class="text-xl font-bold text-dark-text">{{ product.title }}</h2>
        <p class="text-brand text-lg font-semibold mt-2">{{ formatKES(product.price) }}</p>

        <!-- Contact Buttons -->
        <div class="flex gap-4 mt-4">
          <a
            :href="`tel:${contactNumber}`"
            class="flex items-center gap-2 bg-brand text-dark-bg px-4 py-2 rounded-xl font-semibold hover:bg-brand-dark transition"
          >
            <i class="mdi mdi-phone"></i> Call
          </a>
          <a
            :href="`https://wa.me/${cleanNumber(contactNumber)}`"
            target="_blank"
            class="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-green-700 transition"
          >
            <i class="mdi mdi-whatsapp"></i> WhatsApp
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ product: { id: number; title: string; image: string; price: number } }>()

// currency formatting
const formatKES = (amount: number) =>
  new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' }).format(amount)

// grab global config
const config = useRuntimeConfig()
const contactNumber = config.public.contactNumber

// WhatsApp requires a "clean" number without "+"
function cleanNumber(num: string) {
  return num.replace(/\+/g, '').replace(/\s/g, '')
}
</script>
