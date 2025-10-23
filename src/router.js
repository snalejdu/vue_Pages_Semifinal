import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './views/HomePage.vue'
import AboutPage from './views/AboutPage.vue'
import DiffOfComOpt from './views/DiffOfComOpt.vue'


const routes = [
  { path: '/', component: HomePage },
  { path: '/about', component: AboutPage },
  { path: '/diff', component: DiffOfComOpt }

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
