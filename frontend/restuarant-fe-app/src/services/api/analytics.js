import apiClient from './client.js'

class AnalyticsService {
  async getKitchenPerformance(dateRange) {
    const response = await apiClient.get('/analytics/kitchen-performance', {
      params: dateRange
    })
    return response.data
  }

  async getPreparationTimeAccuracy(dateRange) {
    const response = await apiClient.get('/analytics/preparation-time-accuracy', {
      params: dateRange
    })
    return response.data
  }

  async getPeakWaitTimes(dateRange) {
    const response = await apiClient.get('/analytics/peak-wait-times', {
      params: dateRange
    })
    return response.data
  }

  async getMenuItemStats(dateRange) {
    const response = await apiClient.get('/analytics/menu-item-stats', {
      params: dateRange
    })
    return response.data
  }

  async getRestaurantStats(dateRange) {
    const response = await apiClient.get('/analytics/restaurant-stats', {
      params: dateRange
    })
    return response.data
  }
}

export const analyticsService = new AnalyticsService()
export default AnalyticsService