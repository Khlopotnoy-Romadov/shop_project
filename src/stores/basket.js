import { defineStore } from 'pinia'
import { products } from '../data/products'
import { SET_DISCOUNT } from '../data/sets'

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
        .map((it) => {
          // набор
          if (it.setId) {
            const prods = it.productIds.map((id) => products.find((p) => p.id === id)).filter(Boolean)
            const fullPrice = prods.reduce((s, p) => s + p.price, 0)
            const lineTotal = Math.round(fullPrice * (1 - SET_DISCOUNT)) * it.qty
            return { setId: it.setId, name: it.name, products: prods, qty: it.qty, fullPrice, lineTotal }
          }
          // обычный товар
          const product = products.find((p) => p.id === it.productId)
          if (!product) return null
          return { product, qty: it.qty, lineTotal: product.price * it.qty }
        })
        .filter(Boolean),

    totalQty: (state) => state.items.reduce((s, it) => s + it.qty, 0),

    total() {
      return this.detailed.reduce((s, it) => s + it.lineTotal, 0)
    },

    qtyOf: (state) => (productId) => {
      const it = state.items.find((i) => i.productId === productId)
      return it ? it.qty : 0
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
      if (it.qty <= 0) this.items = this.items.filter((i) => i.productId !== productId)
      this.persist()
    },

    remove(productId) {
      this.items = this.items.filter((i) => i.productId !== productId)
      this.persist()
    },

    addSet(name, productIds) {
      const setId = [...productIds].sort((a, b) => a - b).join(',')
      const it = this.items.find((i) => i.setId === setId)
      if (it) it.qty++
      else this.items.push({ setId, name, productIds, qty: 1 })
      this.persist()
    },

    incSet(setId) {
      const it = this.items.find((i) => i.setId === setId)
      if (it) it.qty++
      this.persist()
    },

    decSet(setId) {
      const it = this.items.find((i) => i.setId === setId)
      if (!it) return
      it.qty--
      if (it.qty <= 0) this.items = this.items.filter((i) => i.setId !== setId)
      this.persist()
    },

    removeSet(setId) {
      this.items = this.items.filter((i) => i.setId !== setId)
      this.persist()
    },

    persist() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
  },
})