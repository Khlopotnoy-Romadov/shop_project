import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import App from './App.vue'
import router from './router'
import './style.css'
import { createPinia } from 'pinia'

createApp(App)
  .use(router)
  .use(MotionPlugin)
  .use(createPinia())
  .mount('#app')