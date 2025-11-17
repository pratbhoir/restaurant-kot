// Temporary mock auth service for development
export const authService = {
    async login(credentials) {
      // Simulate API call
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            token: 'mock-jwt-token',
            user: {
              id: 1,
              name: 'Demo User',
              email: credentials.email,
              role: 'WAITER'
            },
            restaurant: {
              id: 1,
              name: 'Demo Restaurant'
            }
          })
        }, 1000)
      })
    },
  
    async register(restaurantData) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            message: 'Registration successful'
          })
        }, 1000)
      })
    },
  
    async logout() {
      return Promise.resolve()
    },
  
    async refreshToken() {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            token: 'new-mock-jwt-token'
          })
        }, 1000)
      })
    }
  }
  
  export default authService