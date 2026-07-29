import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import PortfolioView from '@/views/PortfolioView.vue'
import { useAuthStore } from '@/stores/authStore'

const routes = [
  { name: 'Home', path: '/', component: HomeView },
  { name: 'Portfolio', path: '/portfolio', component: PortfolioView, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, from) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'Home' }
  }
})

export default router
