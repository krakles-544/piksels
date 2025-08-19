<template>
  <div class="bg-dark-bg min-h-screen flex flex-col font-sans">
    <!-- Header -->
    <AppHeader 
      @search="updateSearch" 
      @toggle-cart="showCart = true" 
    />

    <!-- Hero Section -->
     <HeroSection />

    <!-- Main Content -->
    <main class="flex-1">
      <section class="max-w-7xl mx-auto px-6 py-10">
        <!-- Category Filter -->
        <CategoryFilter
          :categories="categories"
          :active="activeCategory"
          @filter="updateCategory"
        />

        <!-- Mirror Gallery with id -->
        <section id="mirror-gallery">
          <MirrorGallery
            :mirrors="mirrors"
            :search="searchQuery"
            :active-category="activeCategory"
            @select="openModal"
            @add-to-cart="addToCart"
          />
        </section>

        <!-- Trust Section -->
         <TrustSection />
        <!-- Reviews Section -->
         <Reviews />
      </section>
    </main>

    <!-- Mirror Modal -->
    <MirrorModal
      v-if="selectedMirror"
      :mirror="selectedMirror"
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

    <!-- ✅ Toast Notification -->
    <Toast :message="toastMessage" :show="showToast" />

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '~/components/AppHeader.vue'
import AppFooter from '~/components/AppFooter.vue'
import HeroSection from '~/components/HeroSection.vue'
import CategoryFilter from '~/components/CategoryFilter.vue'
import MirrorGallery from '~/components/MirrorGallery.vue'
import TrustSection from '~/components/TrustSection.vue'
import Reviews from '~/components/Reviews.vue'
import MirrorModal from '~/components/MirrorModal.vue'
import CartModal from '~/components/CartModal.vue'
import Toast from '~/components/Toast.vue' // 👈 Import Toast


const categories = ['All', 'Wall', 'Floor', 'Vanity', 'Decorative']
const activeCategory = ref('All')
const searchQuery = ref('')
const selectedMirror = ref(null)
const cart = ref<any[]>([])
const showCart = ref(false)

// ✅ Toast state
const showToast = ref(false)
const toastMessage = ref('')
let toastTimeout: ReturnType<typeof setTimeout> | null = null

// Sample mirror data
const mirrors = ref([
  { id: 1, title: 'Classic Wall Mirror', image: '/images/image7.jpeg', price: 6000, category: 'Wall' },
  { id: 2, title: 'Full-Length Standing Mirror', image: '/images/image36.jpeg', price: 6500, category: 'Floor' },
  { id: 3, title: 'Round Vanity Mirror', image: '/images/image6.jpg', price: 4000, category: 'Vanity' },
  { id: 4, title: 'stylish wall Mirror', image: '/images/image2.jpeg', price: 4000, category: 'Vanity' },
  { id: 5, title: 'Custom frame mirrror', image: '/images/image3.jpeg', price: 5000, category: 'Floor' },
])

function updateCategory(category: string) {
  activeCategory.value = category
}

function updateSearch(query: string) {
  searchQuery.value = query
}

function openModal(mirror: any) {
  selectedMirror.value = mirror
}

function addToCart(mirror: any) {
  cart.value.push(mirror)

  // ✅ Clear old toast if still active
  if (toastTimeout) {
    clearTimeout(toastTimeout)
    toastTimeout = null
  }

  // ✅ Show new toast
  toastMessage.value = `${mirror.title} added to cart!`
  showToast.value = true

  // ✅ Auto-hide after 3s
  toastTimeout = setTimeout(() => {
    showToast.value = false
  }, 3000)
}

function removeFromCart(id: number) {
  cart.value = cart.value.filter(item => item.id !== id)
}
</script>
