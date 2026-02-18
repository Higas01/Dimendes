<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Button from '@/components/Button.vue'

const showScrollTop = ref(false)
const SCROLL_THRESHOLD = 300

function updateScrollTop() {
  showScrollTop.value = window.scrollY > SCROLL_THRESHOLD
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollTop, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollTop)
})
</script>

<template>
  <Transition name="scroll-top">
    <div v-show="showScrollTop" class="scroll-top-wrapper">
      <Button
        variant="iconCircle"
        size="md"
        aria-label="Voltar ao topo"
        @click="scrollToTop"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </Button>
    </div>
  </Transition>
</template>

<style scoped>
.scroll-top-wrapper {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 100;
}

.scroll-top-enter-active,
.scroll-top-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.scroll-top-enter-from,
.scroll-top-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
