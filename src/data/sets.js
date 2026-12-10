import { products } from './products'

export const SET_DISCOUNT = 0.1 // скидка 10% за набор

export const SETS = [
  { id: 'white', name: 'Всё в белом', desc: 'Чистый светлый стол', productIds: [1, 5, 8, 11] },
  { id: 'stream', name: 'Для стрима', desc: 'Без лишних проводов', productIds: [2, 9, 13, 15] },
  { id: 'cs2', name: 'Для CS2', desc: 'Скорость и тишина', productIds: [2, 5, 9, 12] },
  { id: 'no-rgb', name: 'Без RGB', desc: 'Строгий стол', productIds: [3, 7, 10, 14] },
]

export function setProducts(set) {
  return set.productIds.map((id) => products.find((p) => p.id === id)).filter(Boolean)
}

export function setFullPrice(set) {
  return setProducts(set).reduce((s, p) => s + p.price, 0)
}

export function setTotal(set) {
  return Math.round(setFullPrice(set) * (1 - SET_DISCOUNT))
}