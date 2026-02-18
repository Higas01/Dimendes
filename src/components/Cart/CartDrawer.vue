<script setup lang="ts">
import { watch, onUnmounted } from 'vue'
import type { CartItem } from '@/stores/cart'
import Button from '@/components/Button.vue'

const props = defineProps<{
  open: boolean
  items: CartItem[]
  totalPrice: number
}>()

const emit = defineEmits<{
  close: []
  'update-quantity': [productId: number, quantity: number]
  remove: [productId: number]
}>()

function formatPrice(value: number) {
  return value.toFixed(2)
}

function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (open) {
      document.addEventListener('keydown', onEscape)
    } else {
      document.removeEventListener('keydown', onEscape)
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  document.removeEventListener('keydown', onEscape)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="cart-overlay">
      <div
        v-show="open"
        class="cart-overlay"
        aria-hidden="true"
        @click.self="emit('close')"
      >
        <Transition name="cart-drawer">
          <aside
            v-show="open"
            class="cart-drawer"
            role="dialog"
            aria-label="Carrinho de compras"
          >
            <div class="cart-drawer__header">
              <h2 class="cart-drawer__title">Carrinho</h2>
              <Button
                variant="icon"
                size="md"
                aria-label="Fechar carrinho"
                @click="emit('close')"
              >
                ×
              </Button>
            </div>
            <div class="cart-drawer__body">
              <p v-if="items.length === 0" class="cart-drawer__empty">
                Seu carrinho está vazio.
              </p>
              <ul v-else class="cart-drawer__list">
                <li
                  v-for="item in items"
                  :key="item.id"
                  class="cart-drawer__item"
                >
                  <div class="cart-drawer__item-image-wrapper">
                    <img
                      :src="item.image"
                      :alt="item.title"
                      class="cart-drawer__item-image"
                      loading="lazy"
                    />
                  </div>
                  <div class="cart-drawer__item-info">
                    <span class="cart-drawer__item-title">{{ item.title }}</span>
                    <span class="cart-drawer__item-price">
                      R$ {{ formatPrice(item.price) }}
                    </span>
                    <div class="cart-drawer__item-actions">
                      <div class="cart-drawer__quantity">
                        <Button
                          variant="icon"
                          size="sm"
                          aria-label="Diminuir quantidade"
                          @click="emit('update-quantity', item.id, item.quantity - 1)"
                        >
                          −
                        </Button>
                        <span class="cart-drawer__qty-value">{{ item.quantity }}</span>
                        <Button
                          variant="icon"
                          size="sm"
                          aria-label="Aumentar quantidade"
                          @click="emit('update-quantity', item.id, item.quantity + 1)"
                        >
                          +
                        </Button>
                      </div>
                      <Button variant="danger" @click="emit('remove', item.id)">
                        Remover
                      </Button>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            <div v-if="items.length > 0" class="cart-drawer__footer">
              <p class="cart-drawer__total">
                Total: <strong>R$ {{ formatPrice(totalPrice) }}</strong>
              </p>
            </div>
          </aside>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cart-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
}

.cart-drawer {
  width: 100%;
  max-width: 380px;
  height: 100%;
  background: #fff;
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.cart-drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.cart-drawer__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a1a1a;
}


.cart-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.5rem;
}

.cart-drawer__empty {
  margin: 0;
  color: #6b7280;
  text-align: center;
  padding: 2rem 0;
}

.cart-drawer__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-drawer__item {
  display: flex;
  gap: 1rem;
  padding: 0.75rem;
  background: #f9fafb;
  border-radius: 10px;
}

.cart-drawer__item-image-wrapper {
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.cart-drawer__item-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cart-drawer__item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.cart-drawer__item-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.cart-drawer__item-price {
  font-size: 0.9375rem;
  font-weight: 700;
  color: #2563eb;
}

.cart-drawer__item-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: auto;
}

.cart-drawer__quantity {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  overflow: hidden;
}

.cart-drawer__qty-value {
  min-width: 1.5rem;
  text-align: center;
  font-size: 0.875rem;
  font-weight: 600;
}

.cart-drawer__footer {
  padding: 1.25rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.cart-drawer__total {
  margin: 0;
  font-size: 1.125rem;
  color: #1a1a1a;
}

.cart-drawer__total strong {
  color: #2563eb;
}

/* Transitions */
.cart-overlay-enter-active,
.cart-overlay-leave-active {
  transition: opacity 0.25s ease;
}

.cart-overlay-enter-from,
.cart-overlay-leave-to {
  opacity: 0;
}

.cart-drawer-enter-active,
.cart-drawer-leave-active {
  transition: transform 0.25s ease;
}

.cart-drawer-enter-from,
.cart-drawer-leave-to {
  transform: translateX(100%);
}
</style>
