import AuthLayout from '@/layouts/AuthLayout.vue'

export default [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/Login.vue'),
    meta: {
      layout: AuthLayout,
      requiresAuth: false
    }
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/Register.vue'),
    meta: {
      layout: AuthLayout,
      requiresAuth: false
    }
  },
  {
    path: '/onboarding',
    name: 'onboarding',
    component: () => import('@/views/auth/Onboarding.vue'),
    meta: {
      requiresAuth: true,
      requiresRestaurant: false
    }
  }
]