import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/auth.js'
import storageService from '@/services/storage.js'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(null)
  const currentRestaurant = ref(null)
  const restaurants = ref([])

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userRole = computed(() => user.value?.role)
  const needsOnboarding = computed(() => user.value?.needsOnboarding)

  // Mock login for demo
  const mockLogin = (credentials) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simple validation for demo
        if (credentials.email && credentials.password) {
          const userData = {
            id: 1,
            name: 'Demo User',
            email: credentials.email,
            role: 'WAITER' // Demo role
          }
          
          const restaurantData = {
            id: 1,
            name: 'Demo Restaurant',
            address: '123 Main Street',
            phone: '+1-555-0123'
          }

          resolve({
            token: 'demo-jwt-token-' + Date.now(),
            user: userData,
            restaurant: restaurantData,
            restaurants: [restaurantData]
          })
        } else {
          reject(new Error('Please enter both email and password'))
        }
      }, 1000)
    })
  }

  // Actions
  const login = async (credentials) => {
    try {
      // Try real service first, fall back to mock for demo
      let response
      try {
        response = await authService.login(credentials)
      } catch (error) {
        console.log('Using mock login for demo')
        response = await mockLogin(credentials)
      }
      
      token.value = response.token
      user.value = response.user
      currentRestaurant.value = response.restaurant
      restaurants.value = response.restaurants || []
      
      storageService.setToken(response.token)
      storageService.setUser(response.user)
      storageService.setRestaurant(response.restaurant)
      
      return response
    } catch (error) {
      throw error
    }
  }

  const register = async (restaurantData) => {
    try {
      const response = await authService.register(restaurantData)
      return response
    } catch (error) {
      throw error
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      token.value = null
      user.value = null
      currentRestaurant.value = null
      restaurants.value = []
      storageService.clear()
    }
  }

  const refreshToken = async () => {
    try {
      const response = await authService.refreshToken()
      token.value = response.token
      storageService.setToken(response.token)
      return true
    } catch (error) {
      logout()
      return false
    }
  }

  const switchRestaurant = async (restaurantId) => {
    const restaurant = restaurants.value.find(r => r.id === restaurantId)
    if (restaurant) {
      currentRestaurant.value = restaurant
      storageService.setRestaurant(restaurant)
    }
  }

  const loadStoredAuth = () => {
    const storedToken = storageService.getToken()
    const storedUser = storageService.getUser()
    const storedRestaurant = storageService.getRestaurant()

    if (storedToken && storedUser) {
      token.value = storedToken
      user.value = storedUser
      currentRestaurant.value = storedRestaurant
    }
  }

  // Initialize from storage
  loadStoredAuth()

  return {
    // State
    user,
    token,
    currentRestaurant,
    restaurants,
    
    // Getters
    isAuthenticated,
    userRole,
    needsOnboarding,
    
    // Actions
    login,
    register,
    logout,
    refreshToken,
    switchRestaurant,
    loadStoredAuth
  }
})