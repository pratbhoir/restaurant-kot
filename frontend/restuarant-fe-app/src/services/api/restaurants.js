import apiClient from './client.js'

class RestaurantService {
  async getTables() {
    const response = await apiClient.get('/tables')
    return response.data
  }

  async getCategories() {
    const response = await apiClient.get('/menu/categories')
    return response.data
  }

  async getMenuItems() {
    const response = await apiClient.get('/menu/items')
    return response.data
  }

  async getKitchens() {
    const response = await apiClient.get('/kitchens')
    return response.data
  }

  async getStations() {
    const response = await apiClient.get('/stations')
    return response.data
  }

  async updateTableStatus(tableId, status) {
    const response = await apiClient.put(`/tables/${tableId}/status`, { status })
    return response.data
  }

  async createMenuItem(itemData) {
    const response = await apiClient.post('/menu/items', itemData)
    return response.data
  }

  async updateMenuItem(itemId, updates) {
    const response = await apiClient.put(`/menu/items/${itemId}`, updates)
    return response.data
  }
}

export const restaurantService = new RestaurantService()
export default RestaurantService