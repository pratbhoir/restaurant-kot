import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Import route modules

import authRoutes from './routes/auth.js'
//import authRoutes from './routes/auth.js'
import waiterRoutes from './routes/waiter.js'
import kitchenRoutes from './routes/kitchen.js'
import adminRoutes from './routes/admin.js'

const routes = [
  ...authRoutes,
  ...waiterRoutes,
  ...kitchenRoutes,
  ...adminRoutes,
  // Fallback route
  {
    path: '/test',
    name: 'test',
    component: () => import('@/views/Test.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Simple auth guard for now
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router