<template>
  <section>
    <div
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8"
    >
      <MirrorCard
        v-for="mirror in filteredMirrors"
        :key="mirror.id"
        :mirror="mirror"
        @click="$emit('select', mirror)"
        @add-to-cart="$emit('add-to-cart', mirror)"
      />
    </div>

    <p
      v-if="filteredMirrors.length === 0"
      class="text-center text-dark-muted mt-10"
    >
      No mirrors found. Try another search or category.
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MirrorCard from './MirrorCard.vue'

const props = defineProps<{
  mirrors: Array<{ id: number; title: string; image: string; price: number; category: string }>
  search: string
  activeCategory: string
}>()

defineEmits(['select', 'add-to-cart'])

const filteredMirrors = computed(() => {
  return props.mirrors.filter((mirror) => {
    const matchesSearch =
      !props.search ||
      mirror.title.toLowerCase().includes(props.search.toLowerCase())

    const matchesCategory =
      props.activeCategory === 'All' ||
      mirror.category === props.activeCategory

    return matchesSearch && matchesCategory
  })
})
</script>
