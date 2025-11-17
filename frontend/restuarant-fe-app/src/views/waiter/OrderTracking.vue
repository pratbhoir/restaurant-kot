<template>
    <div class="order-tracking">
      <div class="page-header">
        <h1>Order Tracking</h1>
        <div class="header-actions">
          <q-btn 
            label="Refresh" 
            icon="refresh" 
            @click="refreshOrders" 
            color="primary"
          />
        </div>
      </div>
  
      <div class="orders-container">
        <div class="orders-section">
          <h2>Active Orders ({{ activeOrders.length }})</h2>
          <div class="orders-list">
            <div 
              v-for="order in activeOrders" 
              :key="order.id"
              :class="['order-card', `priority-${order.priority.toLowerCase()}`]"
            >
              <div class="order-header">
                <div class="order-info">
                  <strong>Order #{{ order.id }}</strong>
                  <span>Table {{ order.tableNumber }}</span>
                  <span class="order-time">{{ formatTime(order.createdAt) }}</span>
                </div>
                <div class="order-status">
                  <q-badge :color="getStatusColor(order.status)">
                    {{ order.status }}
                  </q-badge>
                </div>
              </div>
              
              <div class="order-items">
                <div 
                  v-for="item in order.items" 
                  :key="item.id"
                  class="order-item"
                >
                  <span class="quantity">{{ item.quantity }}x</span>
                  <span class="item-name">{{ item.name }}</span>
                  <q-badge 
                    :color="getItemStatusColor(item.status)"
                    class="item-status"
                  >
                    {{ item.status }}
                  </q-badge>
                </div>
              </div>
  
              <div class="order-footer">
                <div class="order-total">
                  Total: ${{ order.totalAmount }}
                </div>
                <div class="order-actions">
                  <q-btn 
                    v-if="order.status === 'READY'"
                    label="Serve" 
                    color="positive" 
                    size="sm"
                    @click="serveOrder(order.id)"
                  />
                  <q-btn 
                    label="Details" 
                    color="primary" 
                    size="sm"
                    outline
                    @click="viewOrderDetails(order.id)"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div class="orders-section">
          <h2>Completed Orders ({{ completedOrders.length }})</h2>
          <div class="orders-list">
            <div 
              v-for="order in completedOrders" 
              :key="order.id"
              class="order-card completed"
            >
              <div class="order-header">
                <div class="order-info">
                  <strong>Order #{{ order.id }}</strong>
                  <span>Table {{ order.tableNumber }}</span>
                  <span class="order-time">{{ formatTime(order.completedAt) }}</span>
                </div>
                <div class="order-status">
                  <q-badge color="grey">
                    {{ order.status }}
                  </q-badge>
                </div>
              </div>
              <div class="order-total">
                Total: ${{ order.totalAmount }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, onMounted, computed } from 'vue'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'OrderTracking',
    setup() {
      const $q = useQuasar()
      
      const orders = ref([])
      const loading = ref(false)
  
      // Mock data for demo
      const mockOrders = [
        {
          id: 101,
          tableNumber: 2,
          status: 'IN_PREPARATION',
          priority: 'NORMAL',
          totalAmount: 45.50,
          createdAt: new Date(Date.now() - 15 * 60000),
          items: [
            { id: 1, name: 'Margherita Pizza', quantity: 1, status: 'IN_PREPARATION' },
            { id: 2, name: 'Caesar Salad', quantity: 1, status: 'READY' }
          ]
        },
        {
          id: 102,
          tableNumber: 4,
          status: 'READY',
          priority: 'HIGH',
          totalAmount: 68.75,
          createdAt: new Date(Date.now() - 25 * 60000),
          items: [
            { id: 3, name: 'Burger', quantity: 2, status: 'READY' },
            { id: 4, name: 'Fries', quantity: 2, status: 'READY' }
          ]
        },
        {
          id: 103,
          tableNumber: 8,
          status: 'PENDING',
          priority: 'LOW',
          totalAmount: 32.25,
          createdAt: new Date(Date.now() - 10 * 60000),
          items: [
            { id: 5, name: 'Pasta Carbonara', quantity: 1, status: 'PENDING' }
          ]
        },
        {
          id: 100,
          tableNumber: 1,
          status: 'COMPLETED',
          priority: 'NORMAL',
          totalAmount: 55.00,
          createdAt: new Date(Date.now() - 120 * 60000),
          completedAt: new Date(Date.now() - 90 * 60000),
          items: [
            { id: 6, name: 'Steak', quantity: 1, status: 'COMPLETED' },
            { id: 7, name: 'Mashed Potatoes', quantity: 1, status: 'COMPLETED' }
          ]
        }
      ]
  
      const activeOrders = computed(() => 
        orders.value.filter(order => order.status !== 'COMPLETED')
      )
  
      const completedOrders = computed(() => 
        orders.value.filter(order => order.status === 'COMPLETED')
      )
  
      onMounted(() => {
        loadOrders()
      })
  
      const loadOrders = () => {
        loading.value = true
        setTimeout(() => {
          orders.value = mockOrders
          loading.value = false
        }, 500)
      }
  
      const refreshOrders = () => {
        loadOrders()
        $q.notify({
          type: 'positive',
          message: 'Orders refreshed'
        })
      }
  
      const formatTime = (date) => {
        return new Date(date).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }
  
      const getStatusColor = (status) => {
        const colors = {
          'PENDING': 'orange',
          'IN_PREPARATION': 'purple',
          'READY': 'green',
          'COMPLETED': 'grey'
        }
        return colors[status] || 'blue'
      }
  
      const getItemStatusColor = (status) => {
        const colors = {
          'PENDING': 'orange',
          'IN_PREPARATION': 'purple',
          'READY': 'green',
          'COMPLETED': 'grey'
        }
        return colors[status] || 'blue'
      }
  
      const serveOrder = (orderId) => {
        $q.notify({
          message: `Order #${orderId} served`,
          type: 'positive'
        })
        // In real app, update order status
      }
  
      const viewOrderDetails = (orderId) => {
        $q.notify({
          message: `Viewing details for order #${orderId}`,
          type: 'info'
        })
        // In real app, navigate to order details
      }
  
      return {
        orders,
        loading,
        activeOrders,
        completedOrders,
        refreshOrders,
        formatTime,
        getStatusColor,
        getItemStatusColor,
        serveOrder,
        viewOrderDetails
      }
    }
  }
  </script>
  
  <style scoped>
  .order-tracking {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
  }
  
  .page-header h1 {
    margin: 0;
    color: #1976d2;
  }
  
  .orders-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }
  
  .orders-section h2 {
    margin-bottom: 15px;
    color: #333;
    font-size: 1.3rem;
  }
  
  .orders-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .order-card {
    background: white;
    border-radius: 8px;
    padding: 15px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    border-left: 4px solid #2196F3;
  }
  
  .order-card.priority-high {
    border-left-color: #F44336;
  }
  
  .order-card.priority-normal {
    border-left-color: #FF9800;
  }
  
  .order-card.priority-low {
    border-left-color: #4CAF50;
  }
  
  .order-card.completed {
    opacity: 0.7;
  }
  
  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  
  .order-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  
  .order-info strong {
    font-size: 1.1rem;
  }
  
  .order-time {
    font-size: 0.8rem;
    color: #666;
  }
  
  .order-items {
    margin-bottom: 10px;
  }
  
  .order-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 5px 0;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .order-item:last-child {
    border-bottom: none;
  }
  
  .quantity {
    font-weight: bold;
    color: #1976d2;
  }
  
  .item-name {
    flex: 1;
  }
  
  .item-status {
    font-size: 0.7rem;
  }
  
  .order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .order-total {
    font-weight: bold;
    color: #333;
  }
  
  .order-actions {
    display: flex;
    gap: 8px;
  }
  </style>