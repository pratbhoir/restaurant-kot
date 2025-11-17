import { createPinia } from 'pinia'

const pinia = createPinia()

export default pinia

export { useAuthStore } from './auth.js'
export { useRestaurantStore } from './restaurant.js'
export { useOrdersStore } from './orders.js'
export { useKitchenStore } from './kitchen.js'
export { useUIStore } from './ui.js'