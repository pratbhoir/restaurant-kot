import apiClient from './client.js'
import { mockDataService } from '@/services/mockData.js'

class KitchenService {
  async getKOTs(kitchenId) {
    try {
      const response = await apiClient.get(`/kots/kitchens/${kitchenId}`)
      return response.data
    } catch (error) {
      if (error.isMock) {
        await mockDataService.simulateDelay()
        // Return KOTs for the specified kitchen
        const kots = mockDataService.filterByKitchen(mockDataService.kots, kitchenId)
        return kots
      }
      throw error
    }
  }

  async updateKOTStatus(kotId, status) {
    try {
      const response = await apiClient.put(`/kots/${kotId}/status`, { status })
      return response.data
    } catch (error) {
      if (error.isMock) {
        await mockDataService.simulateDelay()
        // Update KOT status in mock data
        const kot = mockDataService.findById(mockDataService.kots, kotId)
        if (kot) {
          kot.status = status
          kot.updatedAt = new Date().toISOString()
          
          if (status === 'IN_PREPARATION' && !kot.startedAt) {
            kot.startedAt = new Date().toISOString()
          }
          
          if (status === 'READY' && !kot.completedAt) {
            kot.completedAt = new Date().toISOString()
          }
        }
        return kot
      }
      throw error
    }
  }

  async updateKOTPriority(kotId, priority) {
    try {
      const response = await apiClient.put(`/kots/${kotId}/priority`, { priority })
      return response.data
    } catch (error) {
      if (error.isMock) {
        await mockDataService.simulateDelay()
        // Update KOT priority in mock data
        const kot = mockDataService.findById(mockDataService.kots, kotId)
        if (kot) {
          kot.priority = priority
        }
        return kot
      }
      throw error
    }
  }

  async getKitchenWaitTime(kitchenId) {
    try {
      const response = await apiClient.get(`/kots/kitchens/${kitchenId}/wait-time`)
      return response.data
    } catch (error) {
      if (error.isMock) {
        await mockDataService.simulateDelay()
        // Calculate estimated wait time based on current KOTs
        const kots = mockDataService.filterByKitchen(mockDataService.kots, kitchenId)
        const activeKots = kots.filter(kot => ['NEW', 'IN_PREPARATION'].includes(kot.status))
        
        let totalTime = 0
        activeKots.forEach(kot => {
          kot.items.forEach(item => {
            if (item.status !== 'READY') {
              totalTime += item.estimatedTime - item.elapsedTime
            }
          })
        })
        
        return {
          estimatedWait: Math.max(5, Math.min(totalTime, 45)),
          activeKOTs: activeKots.length
        }
      }
      throw error
    }
  }

  async getStations(kitchenId) {
    try {
      const response = await apiClient.get(`/kitchens/${kitchenId}/stations`)
      return response.data
    } catch (error) {
      if (error.isMock) {
        await mockDataService.simulateDelay()
        return mockDataService.filterByKitchen(mockDataService.stations, kitchenId)
      }
      throw error
    }
  }

  async getStationWorkload(stationId) {
    try {
      const response = await apiClient.get(`/stations/${stationId}/workload`)
      return response.data
    } catch (error) {
      if (error.isMock) {
        await mockDataService.simulateDelay()
        const station = mockDataService.findById(mockDataService.stations, stationId)
        const stationItems = []
        
        // Find items assigned to this station
        mockDataService.kots.forEach(kot => {
          kot.items.forEach(item => {
            if (item.stationId === parseInt(stationId) && item.status !== 'READY') {
              stationItems.push({
                ...item,
                kotId: kot.id,
                tableNumber: kot.tableNumber
              })
            }
          })
        })
        
        return {
          station: station,
          currentItems: stationItems,
          loadPercentage: Math.round((station.currentLoad / station.capacity) * 100),
          estimatedWait: stationItems.length * 5 // Simple estimation
        }
      }
      throw error
    }
  }
}

export const kitchenService = new KitchenService()
export default KitchenService