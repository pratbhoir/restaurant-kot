import { ORDER_STATUS, KOT_STATUS, TABLE_STATUS, PRIORITY_LEVELS } from './constants'

// Status helpers
export const getStatusColor = (status) => {
  const statusColors = {
    [ORDER_STATUS.PENDING]: 'orange',
    [ORDER_STATUS.CONFIRMED]: 'blue',
    [ORDER_STATUS.IN_PREPARATION]: 'purple',
    [ORDER_STATUS.READY]: 'green',
    [ORDER_STATUS.SERVED]: 'teal',
    [ORDER_STATUS.CANCELLED]: 'red',
    
    [KOT_STATUS.NEW]: 'blue',
    [KOT_STATUS.IN_PREPARATION]: 'purple',
    [KOT_STATUS.READY]: 'green',
    [KOT_STATUS.COMPLETED]: 'teal',
    
    [TABLE_STATUS.AVAILABLE]: 'green',
    [TABLE_STATUS.OCCUPIED]: 'orange',
    [TABLE_STATUS.RESERVED]: 'blue',
    [TABLE_STATUS.CLEANING]: 'red'
  }
  
  return statusColors[status] || 'grey'
}

export const getStatusIcon = (status) => {
  const statusIcons = {
    [ORDER_STATUS.PENDING]: 'schedule',
    [ORDER_STATUS.CONFIRMED]: 'check_circle',
    [ORDER_STATUS.IN_PREPARATION]: 'restaurant',
    [ORDER_STATUS.READY]: 'done_all',
    [ORDER_STATUS.SERVED]: 'local_cafe',
    [ORDER_STATUS.CANCELLED]: 'cancel',
    
    [KOT_STATUS.NEW]: 'add_task',
    [KOT_STATUS.IN_PREPARATION]: 'cooking',
    [KOT_STATUS.READY]: 'done',
    [KOT_STATUS.COMPLETED]: 'check_circle',
    
    [TABLE_STATUS.AVAILABLE]: 'event_available',
    [TABLE_STATUS.OCCUPIED]: 'event_busy',
    [TABLE_STATUS.RESERVED]: 'event_note',
    [TABLE_STATUS.CLEANING]: 'clean_hands'
  }
  
  return statusIcons[status] || 'help'
}

// Time helpers
export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const formatDateTime = (date) => {
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const calculateElapsedTime = (startTime) => {
  const start = new Date(startTime)
  const now = new Date()
  const diffMs = now - start
  const diffMins = Math.floor(diffMs / 60000)
  
  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  
  const diffHours = Math.floor(diffMins / 60)
  return `${diffHours}h ago`
}

// Validation helpers
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[\d\s-()]{10,}$/
  return phoneRegex.test(phone)
}

// Currency helper
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}