import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { orderService } from '@/services/api/orders.js'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([])
  const currentOrder = ref(null)
  const loading = ref(false)

  // Getters
  const activeOrders = computed(() => 
    orders.value.filter(order => 
      ['PENDING', 'CONFIRMED', 'IN_PREPARATION'].includes(order.status)
    )
  )

  const completedOrders = computed(() =>
    orders.value.filter(order => 
      ['READY', 'SERVED', 'COMPLETED'].includes(order.status)
    )
  )

  const pendingOrdersCount = computed(() =>
    orders.value.filter(order => order.status === 'PENDING').length
  )

  // Actions
  const loadOrders = async (filters = {}) => {
    loading.value = true
    try {
      const ordersData = await orderService.getOrders(filters)
      orders.value = ordersData
    } catch (error) {
      console.error('Failed to load orders:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  const createOrder = async (orderData) => {
    try {
      const newOrder = await orderService.createOrder(orderData)
      orders.value.push(newOrder)
      return newOrder
    } catch (error) {
      console.error('Failed to create order:', error)
      throw error
    }
  }

  const getOrder = async (orderId) => {
    try {
      const order = await orderService.getOrder(orderId)
      currentOrder.value = order
      return order
    } catch (error) {
      console.error('Failed to get order:', error)
      throw error
    }
  }

  const updateOrderStatus = async (orderId, status) => {
    try {
      await orderService.updateOrderStatus(orderId, status)
      
      const order = orders.value.find(o => o.id === orderId)
      if (order) {
        order.status = status
        order.updatedAt = new Date().toISOString()
      }
      
      if (currentOrder.value && currentOrder.value.id === orderId) {
        currentOrder.value.status = status
      }
    } catch (error) {
      console.error('Failed to update order status:', error)
      throw error
    }
  }

  const addOrderItem = async (orderId, itemData) => {
    try {
      const updatedOrder = await orderService.addOrderItem(orderId, itemData)
      
      const order = orders.value.find(o => o.id === orderId)
      if (order) {
        Object.assign(order, updatedOrder)
      }
      
      return updatedOrder
    } catch (error) {
      console.error('Failed to add order item:', error)
      throw error
    }
  }

  const updateOrderItem = async (orderId, itemId, updates) => {
    try {
      const updatedOrder = await orderService.updateOrderItem(orderId, itemId, updates)
      
      const order = orders.value.find(o => o.id === orderId)
      if (order) {
        Object.assign(order, updatedOrder)
      }
      
      return updatedOrder
    } catch (error) {
      console.error('Failed to update order item:', error)
      throw error
    }
  }

  const deleteOrderItem = async (orderId, itemId) => {
    try {
      const updatedOrder = await orderService.deleteOrderItem(orderId, itemId)
      
      const order = orders.value.find(o => o.id === orderId)
      if (order) {
        Object.assign(order, updatedOrder)
      }
      
      return updatedOrder
    } catch (error) {
      console.error('Failed to delete order item:', error)
      throw error
    }
  }

  const clearCurrentOrder = () => {
    currentOrder.value = null
  }

  return {
    // State
    orders,
    currentOrder,
    loading,
    
    // Getters
    activeOrders,
    completedOrders,
    pendingOrdersCount,
    
    // Actions
    loadOrders,
    createOrder,
    getOrder,
    updateOrderStatus,
    addOrderItem,
    updateOrderItem,
    deleteOrderItem,
    clearCurrentOrder
  }
})