import { products }  from './products'

export const newArrivals = products.filter((p) => p.isNew)

export const topProducts = products.filter((p) => p.isTop)

export const setups = [
  { id: 1, name: 'Всё в белом', desc: 'Чистый светлый стол', price: '18 985 ₽' },
  { id: 2, name: 'Для стрима', desc: 'Без лишних проводов', price: '27 496 ₽' },
  { id: 3, name: 'Для CS2', desc: 'Скорость и тишина', price: '29 351 ₽' },
  { id: 4, name: 'Без RGB', desc: 'Строгий стол', price: '24 667 ₽' },
]

export const reviews = [
  { id: 1, name: 'Ксения', product: 'Hades', text: 'Клавиатура супер: красивая, удобная, нареканий нет.', rating: 5 },
  { id: 2, name: 'Наталья', product: 'Anvil', text: 'Колонки дают чистый объёмный звук, довольна.', rating: 5 },
  { id: 3, name: 'Иван', product: 'Whisper', text: 'Пережила залитие энергетиком — рекомендую.', rating: 5 },
  { id: 4, name: 'Анна', product: 'Veigar', text: 'Подсветка приятная, не мерцает.', rating: 5 },
]

export const news = [
  { id: 1, title: 'Анонс турнира 5v5', date: '7 декабря', tag: 'Анонс' },
  { id: 2, title: 'Настройка мышей через браузер', date: '3 декабря', tag: 'Новость' },
  { id: 3, title: 'Рейтинг активности сообщества', date: '1 декабря', tag: 'Новость' },
]