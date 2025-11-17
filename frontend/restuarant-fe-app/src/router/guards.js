export const authGuard = async (to, authStore) => {
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
    
    if (requiresAuth && !authStore.isAuthenticated) {
      // Try to refresh token
      try {
        await authStore.refreshToken()
        return true
      } catch (error) {
        return false
      }
    }
    
    return true
  }
  
  export const restaurantGuard = async (to, authStore) => {
    if (to.meta.requiresRestaurant && !authStore.currentRestaurant) {
      return false
    }
    
    return true
  }
  
  export const roleGuard = (to, authStore) => {
    const requiredRoles = to.meta.roles || []
    
    if (requiredRoles.length === 0) {
      return true
    }
    
    return requiredRoles.includes(authStore.user?.role)
  }
  
  export const onboardingGuard = (to, authStore) => {
    if (authStore.user?.needsOnboarding && to.name !== 'onboarding') {
      return '/onboarding'
    }
    
    return true
  }