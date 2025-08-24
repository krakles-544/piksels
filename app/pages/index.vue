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
      <!-- ✅ Shop by Category Section with id -->
      <section id="shop-by-category" class="max-w-7xl mx-auto px-6 py-16">
        <h2 class="text-3xl font-bold text-center mb-12 text-dark-text">
          Shop by Category
        </h2>

        <!-- ✅ Category Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <NuxtLink 
            v-for="category in categories" 
            :key="category.slug" 
            :to="`/${category.slug}`"
            class="group relative bg-dark-card rounded-2xl shadow hover:shadow-lg overflow-hidden transition cursor-pointer"
          >
            <!-- Background Image -->
            <div 
              class="h-48 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              :style="{ backgroundImage: `url(${category.image})` }"
            ></div>
            <!-- Overlay -->
            <div class="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span class="text-xl font-semibold text-white group-hover:text-brand transition">
                {{ category.name }}
              </span>
            </div>
          </NuxtLink>
        </div>
      </section>

      <!-- Trust Section -->
      <TrustSection />

      <!-- Reviews Section -->
      <Reviews />
    </main>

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
import { useRouter } from 'vue-router'
import AppHeader from '~/components/AppHeader.vue'
import AppFooter from '~/components/AppFooter.vue'
import HeroSection from '~/components/HeroSection.vue'
import TrustSection from '~/components/TrustSection.vue'
import Reviews from '~/components/Reviews.vue'
import CartModal from '~/components/CartModal.vue'
import Toast from '~/components/Toast.vue'
import { NuxtLink } from '#components'

const router = useRouter()
// ✅ Categories list
const categories = [
  { name: 'Mirrors', slug: 'mirrors', image: '/images/image1.jpg' },
  { name: 'Chairs', slug: 'chairs', image: '/images/image38.jpg' },
  { name: 'Beds', slug: 'beds', image: '/images/image40.jpg' },
  { name: 'Tables', slug: 'tables', image: '/images/image39.jpg' },
  { name: 'Lampshades', slug: 'lampshades', image: '/images/image41.jpg' },
  { name: 'Aquariums', slug: 'aquariums', image: '/images/image42.jpeg' },
]

const cart = useState<any[]>('cart', () => [])
const showCart = ref(false)

// Toast state
const showToast = ref(false)
const toastMessage = ref('')
let toastTimeout: ReturnType<typeof setTimeout> | null = null

function updateSearch(query: string) {
  const foundCategory = categories.find(cat =>
    cat.name.toLowerCase().includes(query.toLowerCase())
  )

  if (foundCategory) {
    router.push(`/${foundCategory.slug}`)
  } else {
    toastMessage.value = `"${query}" not found in categories`
    showToast.value = true

    if (toastTimeout) clearTimeout(toastTimeout)
    toastTimeout = setTimeout(() => {
      showToast.value = false
    }, 3000)
  }
}

function removeFromCart(id: number) {
  cart.value = cart.value.filter(item => item.id !== id)
}
</script>
