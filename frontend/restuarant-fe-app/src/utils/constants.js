// Application constants
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
export const WS_BASE_URL = import.meta.env.VITE_WS_BASE_URL || '/ws'

// User Roles
export const USER_ROLES = {
  ADMIN: 'ADMIN',
  WAITER: 'WAITER',
  CHEF: 'CHEF',
  KITCHEN_STAFF: 'KITCHEN_STAFF'
}

// Order Status
export const ORDER_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  IN_PREPARATION: 'IN_PREPARATION',
  READY: 'READY',
  SERVED: 'SERVED',
  CANCELLED: 'CANCELLED'
}

// KOT Status
export const KOT_STATUS = {
  NEW: 'NEW',
  IN_PREPARATION: 'IN_PREPARATION',
  READY: 'READY',
  COMPLETED: 'COMPLETED'
}

// Table Status
export const TABLE_STATUS = {
  AVAILABLE: 'AVAILABLE',
  OCCUPIED: 'OCCUPIED',
  RESERVED: 'RESERVED',
  CLEANING: 'CLEANING'
}

// Priority Levels
export const PRIORITY_LEVELS = {
  LOW: 'LOW',
  NORMAL: 'NORMAL',
  HIGH: 'HIGH',
  URGENT: 'URGENT'
}