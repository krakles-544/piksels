<template>
  <section
    class="relative bg-cover bg-center h-[600px] flex items-center"
    style="background-image: url('/images/image37.jpg')"
  >
    <!-- Overlay for readability -->
    <div class="absolute inset-0 bg-black/40"></div>

    <div class="relative max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
      <!-- Left content -->
      <div class="flex-1 text-center md:text-left text-white">
        <h1 class="text-4xl md:text-5xl font-bold leading-tight">
          <span ref="typed"></span>
        </h1>
        <p class="mt-4 text-lg max-w-xl">
          From stylish mirrors to cozy sofas and elegant tables, we deliver quality décor you can trust, right to your doorstep.
          Discover a curated collection that blends design and function — perfect for every room in your home.
        </p>

        <!-- Call to actions -->
        <div class="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button
            @click="scrollToCategory"
            class="bg-brand text-dark-bg font-semibold py-3 px-6 rounded-xl shadow hover:bg-brand-dark transition"
          >
            Shop Now
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Typed from 'typed.js'

const typed = ref<HTMLElement | null>(null)

onMounted(() => {
    if (typed.value) {
        new Typed(typed.value, {
            strings: [
                'Beautiful Interiors, Made Simple',
                'Elevate Your Living Space',
                'Shop Our Exclusive Collection'
            ],
            typeSpeed: 100,
            backSpeed: 50,
            loop: true
        })
    }
})
function scrollToCategory() {
  const section = document.getElementById('shop-by-category')
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>
