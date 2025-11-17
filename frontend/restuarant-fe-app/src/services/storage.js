const StorageService = {
    // Token management
    setToken(token) {
      localStorage.setItem('auth_token', token)
    },
  
    getToken() {
      return localStorage.getItem('auth_token')
    },
  
    removeToken() {
      localStorage.removeItem('auth_token')
    },
  
    // User management
    setUser(user) {
      localStorage.setItem('user', JSON.stringify(user))
    },
  
    getUser() {
      const user = localStorage.getItem('user')
      return user ? JSON.parse(user) : null
    },
  
    removeUser() {
      localStorage.removeItem('user')
    },
  
    // Restaurant management
    setRestaurant(restaurant) {
      localStorage.setItem('current_restaurant', JSON.stringify(restaurant))
    },
  
    getRestaurant() {
      const restaurant = localStorage.getItem('current_restaurant')
      return restaurant ? JSON.parse(restaurant) : null
    },
  
    removeRestaurant() {
      localStorage.removeItem('current_restaurant')
    },
  
    // Clear all auth data
    clear() {
      this.removeToken()
      this.removeUser()
      this.removeRestaurant()
    }
  }
  
  export default StorageService