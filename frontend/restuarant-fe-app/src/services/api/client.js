import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

// Check if we should use mock data (no backend available)
const USE_MOCK_DATA = true

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    // If using mock data, we don't need real API calls
    if (USE_MOCK_DATA) {
      throw new Error('USE_MOCK_DATA: Redirecting to mock service')
    }
    
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors and fallback to mock data
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // If error contains our mock data flag, let the service handle it
    if (error.message === 'USE_MOCK_DATA: Redirecting to mock service') {
      return Promise.reject({ isMock: true })
    }
    
    if (error.response?.status === 401) {
      const authStore = useAuthStore()
      authStore.logout()
      window.location.href = '/login'
    }
    
    // For other errors, try to use mock data as fallback
    console.warn('API call failed, falling back to mock data:', error.message)
    return Promise.reject({ isMock: true, originalError: error })
  }
)

export default apiClient