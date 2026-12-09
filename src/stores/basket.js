import { defineStore } from 'pinia'
import { products } from '../data/products'

const STORAGE_KEY = 'shop-basket'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export const useBasketStore = defineStore('basket', {
  state: () => ({
    items: load(),
  }),

  getters: {
    detailed: (state) =>
      state.items
        .map((it) => ({ ...it, product: products.find((p) => p.id === it.productId) }))
        .filter((it) => it.product),

    qtyOf: (state) => (productId) => {
      const it = state.items.find((i) => i.productId === productId)
      return it ? it.qty : 0
    },

    totalQty: (state) => state.items.reduce((s, it) => s + it.qty, 0),

    total() {
      return this.detailed.reduce((s, it) => s + it.product.price * it.qty, 0)
    },
  },

  actions: {
    add(productId, qty = 1) {
      const it = this.items.find((i) => i.productId === productId)
      if (it) it.qty += qty
      else this.items.push({ productId, qty })
      this.persist()
    },

    inc(productId) {
      const it = this.items.find((i) => i.productId === productId)
      if (it) it.qty++
      this.persist()
    },

    dec(productId) {
      const it = this.items.find((i) => i.productId === productId)
      if (!it) return
      it.qty--
      if (it.qty <= 0) {
        this.items = this.items.filter((i) => i.productId !== productId)
      }
      this.persist()
    },

    remove(productId) {
      this.items = this.items.filter((i) => i.productId !== productId)
      this.persist()
    },

    persist() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
  },
})