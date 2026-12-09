import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'
import PlaceholderView from '../pages/PlaceholderView.vue'
import CatalogView from '../pages/CatalogView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalog/:category?', name: 'catalog', component: CatalogView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: PlaceholderView }
  ],
})

export default router