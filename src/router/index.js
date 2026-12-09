import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'
import PlaceholderView from '../pages/PlaceholderView.vue'
import CatalogView from '../pages/CatalogView.vue'
import ProductView from '../pages/ProductView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(){
    return {top: 0}
  },
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalog/:category?', name: 'catalog', component: CatalogView },
    { path: '/product/:id', name: 'product', component: ProductView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: PlaceholderView }
  ],
})

export default router