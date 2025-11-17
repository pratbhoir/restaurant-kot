import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { kitchenService } from '@/services/api/kitchen.js'
import { webSocketService } from '@/services/websocket.js'

export const useKitchenStore = defineStore('kitchen', () => {
  const currentKitchen = ref(null)
  const kots = ref([])
  const stations = ref([])
  const loading = ref(false)
  const connected = ref(false)

  // Getters
  const pendingKOTsCount = computed(() => 
    kots.value.filter(kot => kot.status === 'NEW').length
  )

  const inPreparationKOTsCount = computed(() =>
    kots.value.filter(kot => kot.status === 'IN_PREPARATION').length
  )

  const readyKOTsCount = computed(() =>
    kots.value.filter(kot => kot.status === 'READY').length
  )

  const averageWaitTime = computed(() => {
    if (kots.value.length === 0) return 0
    
    const totalWait = kots.value.reduce((sum, kot) => {
      const created = new Date(kot.createdAt)
      const now = new Date()
      const waitTime = Math.floor((now - created) / 60000) // minutes
      return sum + waitTime
    }, 0)
    
    return Math.round(totalWait / kots.value.length)
  })

  // Actions
  const loadKitchenData = async (kitchenId) => {
    loading.value = true
    try {
      const [kotsData, stationsData] = await Promise.all([
        kitchenService.getKOTs(kitchenId),
        kitchenService.getStations(kitchenId)
      ])
      
      kots.value = kotsData
      stations.value = stationsData
      currentKitchen.value = { id: kitchenId }
    } catch (error) {
      console.error('Failed to load kitchen data:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  const updateKOTStatus = async (kotId, status) => {
    try {
      await kitchenService.updateKOTStatus(kotId, status)
      
      // Update local state
      const kot = kots.value.find(k => k.id === kotId)
      if (kot) {
        kot.status = status
        kot.updatedAt = new Date().toISOString()
      }
    } catch (error) {
      console.error('Failed to update KOT status:', error)
      throw error
    }
  }

  const updateKOTPriority = async (kotId, priority) => {
    try {
      await kitchenService.updateKOTPriority(kotId, priority)
      
      const kot = kots.value.find(k => k.id === kotId)
      if (kot) {
        kot.priority = priority
      }
    } catch (error) {
      console.error('Failed to update KOT priority:', error)
      throw error
    }
  }

  const connectWebSocket = () => {
    if (!connected.value) {
      webSocketService.connect()
      connected.value = true
      
      // Set up WebSocket listeners
      webSocketService.on('KOT_UPDATED', (data) => {
        const index = kots.value.findIndex(k => k.id === data.id)
        if (index !== -1) {
          kots.value[index] = { ...kots.value[index], ...data }
        }
      })
      
      webSocketService.on('ORDER_CREATED', (data) => {
        // Add new KOTs to the list
        if (data.kots) {
          kots.value.push(...data.kots)
        }
      })
    }
  }

  const disconnectWebSocket = () => {
    if (connected.value) {
      webSocketService.disconnect()
      connected.value = false
    }
  }

  const getKOTsByStatus = (status) => {
    return kots.value.filter(kot => kot.status === status)
  }

  const getStationWorkload = async (stationId) => {
    try {
      const workload = await kitchenService.getStationWorkload(stationId)
      return workload
    } catch (error) {
      console.error('Failed to get station workload:', error)
      throw error
    }
  }

  return {
    // State
    currentKitchen,
    kots,
    stations,
    loading,
    connected,
    
    // Getters
    pendingKOTsCount,
    inPreparationKOTsCount,
    readyKOTsCount,
    averageWaitTime,
    
    // Actions
    loadKitchenData,
    updateKOTStatus,
    updateKOTPriority,
    connectWebSocket,
    disconnectWebSocket,
    getKOTsByStatus,
    getStationWorkload
  }
})