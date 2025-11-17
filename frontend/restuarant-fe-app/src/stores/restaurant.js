import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import restaurantService from '@/services/api/restaurants'

export const useRestaurantStore = defineStore('restaurant', () => {
  const tables = ref([])
  const menuCategories = ref([])
  const menuItems = ref([])
  const kitchens = ref([])
  const stations = ref([])
  const loading = ref(false)

  // Getters
  const availableTables = computed(() => 
    tables.value.filter(table => table.status === 'AVAILABLE')
  )
  
  const occupiedTables = computed(() => 
    tables.value.filter(table => table.status === 'OCCUPIED')
  )

  const menuItemsByCategory = computed(() => {
    const itemsByCategory = {}
    menuCategories.value.forEach(category => {
      itemsByCategory[category.id] = menuItems.value.filter(
        item => item.categoryId === category.id && item.isAvailable
      )
    })
    return itemsByCategory
  })

  // Actions
  const loadRestaurantData = async () => {
    loading.value = true
    try {
      const [tablesData, categoriesData, itemsData, kitchensData, stationsData] = await Promise.all([
        restaurantService.getTables(),
        restaurantService.getCategories(),
        restaurantService.getMenuItems(),
        restaurantService.getKitchens(),
        restaurantService.getStations()
      ])
      
      tables.value = tablesData
      menuCategories.value = categoriesData
      menuItems.value = itemsData
      kitchens.value = kitchensData
      stations.value = stationsData
    } catch (error) {
      console.error('Failed to load restaurant data:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  const updateTableStatus = async (tableId, status) => {
    await restaurantService.updateTableStatus(tableId, status)
    const table = tables.value.find(t => t.id === tableId)
    if (table) {
      table.status = status
    }
  }

  const addMenuItem = async (itemData) => {
    const newItem = await restaurantService.createMenuItem(itemData)
    menuItems.value.push(newItem)
    return newItem
  }

  const updateMenuItem = async (itemId, updates) => {
    const updatedItem = await restaurantService.updateMenuItem(itemId, updates)
    const index = menuItems.value.findIndex(item => item.id === itemId)
    if (index !== -1) {
      menuItems.value[index] = updatedItem
    }
    return updatedItem
  }

  const toggleItemAvailability = async (itemId) => {
    const item = menuItems.value.find(item => item.id === itemId)
    if (item) {
      const updatedItem = await restaurantService.updateMenuItem(itemId, {
        isAvailable: !item.isAvailable
      })
      item.isAvailable = updatedItem.isAvailable
    }
  }

  return {
    // State
    tables,
    menuCategories,
    menuItems,
    kitchens,
    stations,
    loading,
    
    // Getters
    availableTables,
    occupiedTables,
    menuItemsByCategory,
    
    // Actions
    loadRestaurantData,
    updateTableStatus,
    addMenuItem,
    updateMenuItem,
    toggleItemAvailability
  }
})