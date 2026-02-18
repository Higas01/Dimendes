import { defineStore } from 'pinia'
import { getItem, setItem } from '@/helpers/localStorageHelper'

const CART_STORAGE_KEY = 'dimendes_cart'

export interface CartItem {
  id: number
  title: string
  price: number
  image: string
  quantity: number
}

function loadItems(): CartItem[] {
  return getItem<CartItem[]>(CART_STORAGE_KEY, [])
}

function saveItems(items: CartItem[]) {
  setItem(CART_STORAGE_KEY, items)
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: loadItems() as CartItem[],
    isOpen: false
  }),

  getters: {
    totalItems(state): number {
      return state.items.reduce((acc, item) => acc + item.quantity, 0)
    },
    totalPrice(state): number {
      return state.items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    }
  },

  actions: {
    addItem(product: { id: number; title: string; price: number; image: string }) {
      const existing = this.items.find((i) => i.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        this.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1
        })
      }
      saveItems(this.items)
    },

    removeItem(productId: number) {
      this.items = this.items.filter((i) => i.id !== productId)
      saveItems(this.items)
    },

    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find((i) => i.id === productId)
      if (!item) return
      if (quantity < 1) {
        this.removeItem(productId)
      } else {
        item.quantity = quantity
        saveItems(this.items)
      }
    },

    openCart() {
      this.isOpen = true
    },

    closeCart() {
      this.isOpen = false
    },

    toggleCart() {
      this.isOpen = !this.isOpen
    }
  }
})
