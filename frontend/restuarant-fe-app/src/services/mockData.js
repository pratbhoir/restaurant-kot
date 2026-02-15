// Comprehensive mock data for the entire application
class MockDataService {
  constructor() {
    this.tables = this.generateTables()
    this.menuItems = this.generateMenuItems()
    this.orders = this.generateOrders()
    this.kots = this.generateKOTs()
    this.stations = this.generateStations()
    this.kitchens = this.generateKitchens()
    this.users = this.generateUsers()
  }

  // Generate mock tables
  generateTables() {
    return [
      { id: 1, number: 1, capacity: 4, status: 'AVAILABLE', currentOrder: null },
      { id: 2, number: 2, capacity: 2, status: 'OCCUPIED', currentOrder: { id: 101, elapsedTime: '15m' } },
      { id: 3, number: 3, capacity: 6, status: 'AVAILABLE', currentOrder: null },
      { id: 4, number: 4, capacity: 4, status: 'OCCUPIED', currentOrder: { id: 102, elapsedTime: '25m' } },
      { id: 5, number: 5, capacity: 2, status: 'RESERVED', currentOrder: null },
      { id: 6, number: 6, capacity: 8, status: 'AVAILABLE', currentOrder: null },
      { id: 7, number: 7, capacity: 4, status: 'CLEANING', currentOrder: null },
      { id: 8, number: 8, capacity: 2, status: 'OCCUPIED', currentOrder: { id: 103, elapsedTime: '10m' } }
    ]
  }

  // Generate mock menu items
  generateMenuItems() {
    return [
      { id: 1, name: 'Bruschetta', price: 8.99, description: 'Toasted bread with tomatoes', prepTime: 10, kitchen: 'Cold Kitchen', categoryId: 1, available: true },
      { id: 2, name: 'Caesar Salad', price: 12.99, description: 'Fresh romaine with Caesar dressing', prepTime: 8, kitchen: 'Cold Kitchen', categoryId: 1, available: true },
      { id: 3, name: 'Margherita Pizza', price: 14.99, description: 'Classic pizza with tomato and mozzarella', prepTime: 15, kitchen: 'Main Kitchen', categoryId: 2, available: true },
      { id: 4, name: 'Burger', price: 16.99, description: 'Beef patty with cheese and vegetables', prepTime: 12, kitchen: 'Grill Station', categoryId: 2, available: true },
      { id: 5, name: 'Pasta Carbonara', price: 18.99, description: 'Creamy pasta with bacon and cheese', prepTime: 20, kitchen: 'Main Kitchen', categoryId: 2, available: true },
      { id: 6, name: 'Steak', price: 24.99, description: 'Grilled steak with herbs', prepTime: 18, kitchen: 'Grill Station', categoryId: 2, available: true },
      { id: 7, name: 'Chocolate Cake', price: 7.99, description: 'Rich chocolate dessert', prepTime: 5, kitchen: 'Pastry', categoryId: 3, available: true },
      { id: 8, name: 'Coke', price: 2.99, description: 'Carbonated soft drink', prepTime: 1, kitchen: 'Bar', categoryId: 4, available: true }
    ]
  }

  // Generate mock orders
  generateOrders() {
    const now = new Date()
    return [
      {
        id: 101,
        tableNumber: 2,
        status: 'IN_PREPARATION',
        priority: 'NORMAL',
        totalAmount: 45.50,
        createdAt: new Date(now.getTime() - 15 * 60000),
        items: [
          { id: 1, name: 'Margherita Pizza', quantity: 1, status: 'IN_PREPARATION', progress: 65 },
          { id: 2, name: 'Caesar Salad', quantity: 1, status: 'READY', progress: 100 }
        ]
      },
      {
        id: 102,
        tableNumber: 4,
        status: 'READY',
        priority: 'HIGH',
        totalAmount: 68.75,
        createdAt: new Date(now.getTime() - 25 * 60000),
        items: [
          { id: 3, name: 'Burger', quantity: 2, status: 'READY', progress: 100 },
          { id: 4, name: 'Fries', quantity: 2, status: 'READY', progress: 100 }
        ]
      },
      {
        id: 103,
        tableNumber: 8,
        status: 'PENDING',
        priority: 'LOW',
        totalAmount: 32.25,
        createdAt: new Date(now.getTime() - 10 * 60000),
        items: [
          { id: 5, name: 'Pasta Carbonara', quantity: 1, status: 'PENDING', progress: 0 }
        ]
      }
    ]
  }

  // Generate mock KOTs (Kitchen Order Tickets)
  generateKOTs() {
    const now = new Date()
    return [
      {
        id: 201,
        orderId: 101,
        kitchenId: 1,
        tableNumber: 2,
        status: 'IN_PREPARATION',
        priority: 'NORMAL',
        createdAt: new Date(now.getTime() - 15 * 60000),
        startedAt: new Date(now.getTime() - 10 * 60000),
        items: [
          { id: 1, name: 'Margherita Pizza', quantity: 1, status: 'IN_PREPARATION', stationId: 1, progress: 65, estimatedTime: 15, elapsedTime: 10 },
          { id: 2, name: 'Caesar Salad', quantity: 1, status: 'READY', stationId: 3, progress: 100, estimatedTime: 8, elapsedTime: 8 }
        ]
      },
      {
        id: 202,
        orderId: 102,
        kitchenId: 1,
        tableNumber: 4,
        status: 'READY',
        priority: 'HIGH',
        createdAt: new Date(now.getTime() - 25 * 60000),
        startedAt: new Date(now.getTime() - 20 * 60000),
        completedAt: new Date(now.getTime() - 2 * 60000),
        items: [
          { id: 3, name: 'Burger', quantity: 2, status: 'READY', stationId: 1, progress: 100, estimatedTime: 12, elapsedTime: 12 },
          { id: 4, name: 'Fries', quantity: 2, status: 'READY', stationId: 2, progress: 100, estimatedTime: 8, elapsedTime: 8 }
        ]
      },
      {
        id: 203,
        orderId: 103,
        kitchenId: 1,
        tableNumber: 8,
        status: 'NEW',
        priority: 'LOW',
        createdAt: new Date(now.getTime() - 10 * 60000),
        items: [
          { id: 5, name: 'Pasta Carbonara', quantity: 1, status: 'PENDING', stationId: 1, progress: 0, estimatedTime: 20, elapsedTime: 0 }
        ]
      }
    ]
  }

  // Generate mock stations
  generateStations() {
    return [
      { id: 1, name: 'Grill Station', kitchenId: 1, capacity: 2, currentLoad: 1, prepTimeBuffer: 5, isParallel: true, isActive: true },
      { id: 2, name: 'Fry Station', kitchenId: 1, capacity: 1, currentLoad: 0, prepTimeBuffer: 3, isParallel: false, isActive: true },
      { id: 3, name: 'Cold Station', kitchenId: 1, capacity: 3, currentLoad: 2, prepTimeBuffer: 2, isParallel: true, isActive: true },
      { id: 4, name: 'Pizza Oven', kitchenId: 1, capacity: 1, currentLoad: 1, prepTimeBuffer: 8, isParallel: false, isActive: true },
      { id: 5, name: 'Bar Station', kitchenId: 2, capacity: 2, currentLoad: 1, prepTimeBuffer: 2, isParallel: true, isActive: true }
    ]
  }

  // Generate mock kitchens
  generateKitchens() {
    return [
      { id: 1, name: 'Main Kitchen', description: 'Primary cooking area', isActive: true },
      { id: 2, name: 'Bar', description: 'Beverage preparation', isActive: true },
      { id: 3, name: 'Pastry', description: 'Desserts and baked goods', isActive: true }
    ]
  }

  // Generate mock users
  generateUsers() {
    return [
      { id: 1, name: 'John Doe', email: 'john@restaurant.com', role: 'WAITER', isActive: true },
      { id: 2, name: 'Jane Smith', email: 'jane@restaurant.com', role: 'CHEF', isActive: true },
      { id: 3, name: 'Mike Johnson', email: 'mike@restaurant.com', role: 'KITCHEN_STAFF', isActive: true },
      { id: 4, name: 'Sarah Wilson', email: 'sarah@restaurant.com', role: 'ADMIN', isActive: true }
    ]
  }

  // Simulate API delay
  async simulateDelay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  // Find by ID helper
  findById(collection, id) {
    return collection.find(item => item.id === parseInt(id))
  }

  // Filter by kitchen ID helper
  filterByKitchen(collection, kitchenId) {
    return collection.filter(item => item.kitchenId === parseInt(kitchenId))
  }
}

// Create singleton instance
export const mockDataService = new MockDataService()