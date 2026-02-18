<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import Button from '@/components/Button.vue'

const router = useRouter()
const countdown = ref(5)
let timeoutId: ReturnType<typeof setInterval> | null = null

function goHome() {
  router.push({ name: 'home' })
}

onMounted(() => {
  timeoutId = setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0 && timeoutId) {
      clearInterval(timeoutId)
      timeoutId = null
      router.push({ name: 'home' })
    }
  }, 1000)
})

onUnmounted(() => {
  if (timeoutId) {
    clearInterval(timeoutId)
    timeoutId = null
  }
})
</script>

<template>
  <div class="not-found">
    <div class="not-found__card">
      <h1 class="not-found__title">404</h1>
      <p class="not-found__text">Página não encontrada</p>
      <p class="not-found__subtext">
        Esta rota não existe. Sendo redirecionado em <strong>{{ countdown }}</strong> segundos…
      </p>
      <Button variant="primary" @click="goHome">
        Voltar ao início
      </Button>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding: 2rem;
}

.not-found__card {
  max-width: 360px;
  width: 100%;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.not-found__title {
  margin: 0 0 0.5rem;
  font-size: 3rem;
  font-weight: 700;
  color: #1a1a1a;
  line-height: 1;
}

.not-found__text {
  margin: 0 0 0.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: #374151;
}

.not-found__subtext {
  margin: 0 0 1.5rem;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: #6b7280;
}

.not-found__subtext strong {
  color: #2563eb;
  font-weight: 600;
}
</style>
