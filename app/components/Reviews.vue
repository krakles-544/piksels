<template>
  <section class="mt-12">
    <h2 class="text-2xl font-bold text-dark-text mb-6 text-center">What Our Customers Say</h2>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(review, index) in reviews"
        :key="index"
        class="bg-dark-card text-dark-text p-6 rounded-2xl shadow-card"
      >
        <!-- Avatar with initials -->
        <div class="flex items-center gap-4 mb-4">
          <div
            class="w-12 h-12 rounded-full bg-brand text-dark-bg flex items-center justify-center font-bold text-lg"
          >
            {{ getInitials(review.name) }}
          </div>
          <div>
            <p class="font-semibold">{{ review.name }}</p>
          </div>
        </div>

        <!-- Review text -->
        <p class="text-dark-muted">"{{ review.comment }}"</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const reviews = [
  { name: "Karanja Kelvin", comment: "Absolutely love the lampshade! High quality and design. I noticed fast delivery as well." },
  { name: "Nancy M", comment: "Great craftsmanship. The coach looks amazing in my room." },
  { name: "Jonah Mwaura", comment: "Beautiful decorative mirror. Adds so much style to my space." }
]

// function to extract initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
}
</script>
