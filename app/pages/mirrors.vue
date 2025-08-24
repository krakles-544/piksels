<template>
    <div class="bg-dark-bg min-h-screen flex flex-col font-sans">
        <!-- Header -->
         <AppHeader @toggle-cart="showCart = true" />

        <!-- Page Title -->
         <section class="max-w-7xl mx-auto px-6 py-12">
            <h1 class="text-4xl font-bold text-center text-dark-text mb-10">
                Mirrors Collection
            </h1>

            <!-- Product Grid -->
             <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <div
                    v-for="mirror in mirrors"
                    :key="mirror.id"
                    class="bg-dark-card rounded-2xl shadow hover:shadow-lg overflow-hidden transition cursor-pointer"
                    @click="openModal(mirror)"
                >
                    <img
                        :src="mirror.image"
                        :alt="mirror.title"
                        class="h-56 w-full object-cover"
                    />
                    <div class="p-4">
                        <h3 class="text-lg font-semibold text-dark-text">{{  mirror.title }}</h3>
                        <p class="text-brand font-bold mt-2">Ksh {{ mirror.price }}</p>

                        <!-- Add to Cart Button -->
                        <button
                            @click.stop="addToCart(mirror)"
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
            v-if="selectedMirror"
            :product="selectedMirror"
            @close="selectedMirror = null"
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

const mirrors = ref([
    { id: 1, title: 'Classic Wall Mirror', image: '/images/image7.jpeg', price: 6000 },
    { id: 2, title: 'Curved Standing Mirror', image: '/images/image36.jpeg', price: 6500 },
    { id: 3, title: 'Round Vanity Mirror', image: '/images/image19.jpeg', price: 4000 },
    { id: 4, title: 'Stylish Wall Mirror', image: '/images/image5.jpg', price: 4000 },
    { id: 5, title: 'Round Bathroom Mirror', image: '/images/image6.jpg', price: 4000 },
    { id: 6, title: 'Simple Wall Mirror', image: '/images/image10.jpg', price: 4000 },
    { id: 7, title: 'Custom Frame Mirror', image: '/images/image3.jpeg', price: 4000 },
    { id: 8, title: 'Curved Edge Mirror', image: '/images/image2.jpeg', price: 4000 },
    { id: 9, title: 'Full Length Standing Mirror', image: '/images/image18.jpeg', price: 4000 },
    { id: 10, title: 'Custom-made Wall Mirror', image: '/images/image21.jpeg', price: 4000 },

])

const selectedMirror = ref(null)
const cart = useState<any[]>('cart', () => [])
const showCart = ref(false)

const showToast = ref(false)
const toastMessage = ref('')
let toastTimeout: ReturnType<typeof setTimeout> | null = null

function openModal(mirror: any) {
    selectedMirror.value = mirror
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