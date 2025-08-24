<template>
    <div class="bg-dark-bg min-h-screen flex flex-col font-sans">
        <!-- Header -->
        <AppHeader @toggle-cart="showCart = true" />

        <!-- Page Title -->
        <section class="max-w-7xl mx-auto px-6 py-12">
            <h1 class="text-4xl font-bold text-center text-dark-text mb-10">
                Beds Collection
            </h1>

            <!-- Product Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <div
                    v-for="bed in beds"
                    :key="bed.id"
                    class="bg-dark-card rounded-2xl shadow hover:shadow-lg overflow-hidden transition"
                >

                    <!-- Product Image (click = open modal only) -->
                    <img
                        :src="bed.image"
                        :alt="bed.title"
                        class="h-56 w-full object-cover cursor-pointer"
                        @click="openModal(bed)"
                    />

                    <!-- Product Info -->
                    <div class="p-4">
                        <h3 class="text-lg font-semibold text-dark-text">{{ bed.title }}</h3>
                        <p class="text-brand font-bold mt-2">Ksh {{ bed.price }}</p>

                        <!-- Add to Cart Button -->
                        <button
                            @click.stop="addToCart(bed)"
                            class="mt-3 w-full bg-brand text-dark-bg font-semibold py-2 px-4 rounded-xl shadow hover:bg-brand-dark transition"
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Product Modal -->
        <ProductModal
            v-if="selectedBed"
            :product="selectedBed"
            @close="selectedBed = null"
        />

        <!-- Cart Modal -->
        <CartModal
            :is-open="showCart"
            :cart-items="cart"
            contact-number="+254112482493"
            @close="showCart = false"
            @remove-item="removeFromCart"
        />

        <!-- Toast Notification -->
        <Toast :message="toastMessage" :show="showToast" />

        <!-- Footer -->
        <AppFooter />
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '~/components/AppHeader.vue';
import AppFooter from '~/components/AppFooter.vue';
import ProductModal from '~/components/ProductModal.vue';
import CartModal from '~/components/CartModal.vue';
import Toast from '~/components/Toast.vue';

const beds = ref([
    { id: 1, title: 'Modern King Bed', image: '/images/bed4.jpeg', price: 55000},
    { id: 2, title: 'Classic Wooden Bed', image: '/images/bed3.jpeg', price: 48000},
    { id: 3, title: 'Upholstered Queen Bed', image: '/images/bed1.jpeg', price: 50000},
    { id: 4, title: 'Classic Double Decker', image: '/images/bed8.jpeg', price: 60000},
    { id: 5, title: 'Simple Wooden Double Decker', image: '/images/bed5.jpeg', price: 60000},
    { id: 6, title: 'Custom Double Decker', image: '/images/bed7.jpeg', price: 60000},
    { id: 7, title: 'Master Bed', image: '/images/bed10.jpeg', price: 60000},
    { id: 8, title: 'Minimalist Platform Bed', image: '/images/bed9.jpeg', price: 60000},
    { id: 9, title: 'Slamber Land Bed', image: '/images/bed2.jpeg', price: 60000},
    { id: 10, title: 'Minimalist Double Decker', image: '/images/bed6.jpeg', price: 60000},

])

const selectedBed = ref(null)
const cart = useState<any[]>('cart', () => [])
const showCart = ref(false)

const showToast = ref(false)
const toastMessage = ref('')
let toastTimeout: ReturnType<typeof setTimeout> | null = null

function openModal(bed: any) {
    selectedBed.value = bed
}

function addToCart(product: any) {
  const existing = cart.value.find(item => item.id === product.id)

  if (existing) {
    existing.quantity += 1
  } else {
    cart.value.push({ ...product, quantity: 1 })
  }

  // Toast notification
  if (toastTimeout) clearTimeout(toastTimeout)

  toastMessage.value = `${product.title} added to cart!`
  showToast.value = true

  toastTimeout = setTimeout(() => {
    showToast.value = false
  }, 3000)
}


function removeFromCart(id: number) {
  const item = cart.value.find(i => i.id === id)
  if (!item) return

  if (item.quantity > 1) {
    item.quantity -= 1
  } else {
    cart.value = cart.value.filter(i => i.id !== id)
  }
}

</script>