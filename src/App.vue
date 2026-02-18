<script setup lang="ts">
import CartDrawer from '@/components/Cart/CartDrawer.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'
import Button from '@/components/Button.vue'
import { useCartStore } from '@/stores/cart'
import { useTheme } from '@/composables/useTheme'

const cartStore = useCartStore()
const { isDark, toggle: toggleTheme } = useTheme()
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <router-link to="/" class="app-logo">Produtos</router-link>
      <div class="app-header__actions">
        <Button
          variant="icon"
          size="md"
          :aria-label="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'"
          @click="toggleTheme"
        >
          <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </Button>
        <Button
          variant="outline"
          aria-label="Abrir carrinho"
          class="cart-trigger"
          @click="cartStore.openCart"
        >
        <svg class="cart-trigger__icon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        <span class="cart-trigger__label">Carrinho</span>
        <span v-if="cartStore.totalItems > 0" class="cart-trigger__badge">{{ cartStore.totalItems }}</span>
        </Button>
      </div>
    </header>
    <CartDrawer
      :open="cartStore.isOpen"
      :items="cartStore.items"
      :total-price="cartStore.totalPrice"
      @close="cartStore.closeCart"
      @update-quantity="cartStore.updateQuantity"
      @remove="cartStore.removeItem"
    />
    <main class="app-main">
      <router-view />
    </main>
    <ScrollToTop />
  </div>
</template>

<style scoped>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 0.5rem 0;
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.app-logo {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1a1a1a;
  text-decoration: none;
}

.app-logo:hover {
  color: #2563eb;
}

.app-main {
  min-height: 60vh;
}

.cart-trigger__icon {
  flex-shrink: 0;
}

.cart-trigger__label {
  display: none;
}

@media (min-width: 480px) {
  .cart-trigger__label {
    display: inline;
  }
}

.cart-trigger__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  font-size: 0.75rem;
  color: #fff;
  background: #2563eb;
  border-radius: 999px;
}
</style>
