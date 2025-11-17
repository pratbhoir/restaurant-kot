import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export function useAuth() {
  const router = useRouter()
  const authStore = useAuthStore()
  
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)
  const currentRestaurant = computed(() => authStore.currentRestaurant)

  const login = async (credentials) => {
    loading.value = true
    error.value = null
    
    try {
      await authStore.login(credentials)
      await redirectAfterLogin()
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    await authStore.logout()
    router.push('/login')
  }

  const redirectAfterLogin = async () => {
    const userRole = authStore.user?.role
    
    switch (userRole) {
      case 'ADMIN':
        await router.push('/admin/dashboard')
        break
      case 'WAITER':
        await router.push('/waiter/dashboard')
        break
      case 'CHEF':
      case 'KITCHEN_STAFF':
        await router.push('/kitchen/dashboard')
        break
      default:
        await router.push('/onboarding')
    }
  }

  return {
    // State
    loading,
    error,
    
    // Getters
    isAuthenticated,
    user,
    currentRestaurant,
    
    // Actions
    login,
    logout
  }
}