import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUIStore = defineStore('ui', () => {
  const globalLoading = ref(false)
  const notifications = ref([])
  const sidebarOpen = ref(true)

  const setGlobalLoading = (loading) => {
    globalLoading.value = loading
  }

  const addNotification = (notification) => {
    const id = Date.now() + Math.random()
    notifications.value.push({
      id,
      type: 'info',
      title: 'Notification',
      message: '',
      timeout: 5000,
      ...notification
    })

    // Auto remove after timeout
    if (notification.timeout !== 0) {
      setTimeout(() => {
        removeNotification(id)
      }, notification.timeout)
    }
  }

  const removeNotification = (id) => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  const clearNotifications = () => {
    notifications.value = []
  }

  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }

  return {
    // State
    globalLoading,
    notifications,
    sidebarOpen,

    // Actions
    setGlobalLoading,
    addNotification,
    removeNotification,
    clearNotifications,
    toggleSidebar
  }
})