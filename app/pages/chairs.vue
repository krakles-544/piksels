<template>
    <div class="bg-dark-bg min-h-screen flex flex-col font-sans">
        <!-- Header -->
        <AppHeader @toggle-cart="showCart = true" />

        <!-- Page Title -->
        <section class="max-w-7xl mx-auto px-6 py-12">
            <h1 class="text-44 font-bold text-center text-dark-text mb-10">
                Chairs Collection
            </h1>

            <!-- Product Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                <div
                    v-for="chair in chairs"
                    :key="chair.id"
                    class="bg-dark-card rounded-2xl shadow hover:shadow-lg overflow-hidden transition"
                >
                    <!-- Product Image (click = open modal only)-->
                    <img
                        :src="chair.image"
                        :alt="chair.title"
                        class="h-56 w-full object-cover cursor-pointer"
                        @click="openModal(chair)"
                    />

                    <!-- Product Info -->
                    <div class="p-4">
                        <h3 class="text-lg font-semibold text-dark-text">{{ chair.title }}</h3>
                        <p class="text-brand font-bold mt-2">Ksh {{ chair.price }}</p>

                        <!-- Add to Cart Button -->
                        <button
                            @click.stop="addToCart(chair)"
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
             v-if="selectedChair"
             :product="selectedChair"
             @close="selectedChair = null"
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

const chairs = ref([
    { id: 1, title: 'Luxury Leather Sofa', image: '/images/chair11.jpeg', price: 45000 },
    { id: 2, title: 'Modern Fabric Sofa', image: '/images/chair9.jpeg', price: 38000 },
    { id: 3, title: 'Classic Wooden Sofa', image: '/images/chair10.jpeg', price: 45000 },
    { id: 4, title: 'Home Office Seat', image: '/images/chair1.jpeg', price: 45000 },
    { id: 5, title: 'Simple Design Seats', image: '/images/chair2.jpeg', price: 45000 },
    { id: 6, title: 'Soft Comfy Cloud Chair', image: '/images/chair3.jpeg', price: 45000 },
    { id: 7, title: 'L-Shaped Sectional Sofa', image: '/images/chair4.jpeg', price: 45000 },
    { id: 8, title: 'Blue Sofa', image: '/images/chair12.jpeg', price: 45000 },
    { id: 9, title: 'Cube Comfy Chairs', image: '/images/chair7.jpeg', price: 45000 },
    { id: 10, title: 'Minimalist Coach', image: '/images/chair8.jpeg', price: 45000 },

])

const selectedChair = ref(null)
const cart = useState<any[]>('cart', () => [])
const showCart = ref(false)

const showToast = ref(false)
const toastMessage = ref('')
let toastTimeout: ReturnType<typeof setTimeout> | null = null

function openModal(chair: any) {
    selectedChair.value = chair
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