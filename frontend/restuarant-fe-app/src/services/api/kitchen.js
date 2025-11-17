import apiClient from './client.js'

class KitchenService {
  async getKOTs(kitchenId) {
    const response = await apiClient.get(`/kots/kitchens/${kitchenId}`)
    return response.data
  }

  async updateKOTStatus(kotId, status) {
    const response = await apiClient.put(`/kots/${kotId}/status`, { status })
    return response.data
  }

  async updateKOTPriority(kotId, priority) {
    const response = await apiClient.put(`/kots/${kotId}/priority`, { priority })
    return response.data
  }

  async getKitchenWaitTime(kitchenId) {
    const response = await apiClient.get(`/kots/kitchens/${kitchenId}/wait-time`)
    return response.data
  }

  async getStationWorkload(stationId) {
    const response = await apiClient.get(`/stations/${stationId}/workload`)
    return response.data
  }
}

export const kitchenService = new KitchenService()
export default KitchenService