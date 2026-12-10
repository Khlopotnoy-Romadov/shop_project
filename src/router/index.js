import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'
import PlaceholderView from '../pages/PlaceholderView.vue'
import CatalogView from '../pages/CatalogView.vue'
import ProductView from '../pages/ProductView.vue'
import NewView from '../pages/NewView.vue'
import CollectionsView from '../pages/CollectionsView.vue'
import SetupBuilderView from '../pages/SetupBuilderView.vue'
import SupportView from '../pages/SupportView.vue'
import BasketView from '../pages/BasketView.vue'
import LoginView from '../pages/LoginView.vue'
import SetDetailView from '../pages/SetDetailView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(){
    return {top: 0}
  },
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/catalog/:category?', name: 'catalog', component: CatalogView },
    { path: '/product/:id', name: 'product', component: ProductView },
    { path: '/new', name: 'new', component: NewView },
    { path: '/collections', name: 'collections', component: CollectionsView },
    { path: '/setup-builder', name: 'setup-builder', component: SetupBuilderView },
    { path: '/support', name: 'support', component: SupportView },
    { path: '/basket', name: 'basket', component: BasketView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/set/:id', name: 'set', component: SetDetailView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: PlaceholderView },
  ],
})

export default router