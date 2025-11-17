<template>
    <div class="table-management">
      <div class="page-header">
        <h1>Table Management</h1>
        <q-btn 
          label="Refresh" 
          icon="refresh" 
          @click="refreshTables" 
          color="primary"
        />
      </div>
  
      <div class="table-grid">
        <div 
          v-for="table in tables" 
          :key="table.id"
          :class="['table-card', `status-${table.status.toLowerCase()}`]"
          @click="selectTable(table)"
        >
          <div class="table-number">Table {{ table.number }}</div>
          <div class="table-capacity">{{ table.capacity }} seats</div>
          <div class="table-status">
            <q-icon :name="getStatusIcon(table.status)" />
            {{ table.status }}
          </div>
          <div v-if="table.currentOrder" class="order-info">
            Order #{{ table.currentOrder.id }}
            <div class="order-timer">{{ table.currentOrder.elapsedTime }}</div>
          </div>
          <div class="table-actions">
            <q-btn 
              v-if="table.status === 'AVAILABLE'"
              label="Seat Guests" 
              color="primary" 
              size="sm"
              @click.stop="seatTable(table.id)"
            />
            <q-btn 
              v-if="table.status === 'OCCUPIED'"
              label="View Order" 
              color="secondary" 
              size="sm"
              @click.stop="viewOrder(table.currentOrder.id)"
            />
            <q-btn 
              v-if="table.status === 'OCCUPIED'"
              label="Checkout" 
              color="positive" 
              size="sm"
              @click.stop="checkoutTable(table.id)"
            />
          </div>
        </div>
      </div>
  
      <!-- Status Legend -->
      <div class="status-legend">
        <div class="legend-item">
          <div class="status-indicator available"></div>
          <span>Available</span>
        </div>
        <div class="legend-item">
          <div class="status-indicator occupied"></div>
          <span>Occupied</span>
        </div>
        <div class="legend-item">
          <div class="status-indicator reserved"></div>
          <span>Reserved</span>
        </div>
        <div class="legend-item">
          <div class="status-indicator cleaning"></div>
          <span>Cleaning</span>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from 'vue'
  import { useQuasar } from 'quasar'
  import { useRouter } from 'vue-router'
  
  export default {
    name: 'TableManagement',
    setup() {
      const $q = useQuasar()
      const router = useRouter()
      
      const tables = ref([])
      const loading = ref(false)
  
      // Mock data for demo
      const mockTables = [
        { id: 1, number: 1, capacity: 4, status: 'AVAILABLE', currentOrder: null },
        { id: 2, number: 2, capacity: 2, status: 'OCCUPIED', currentOrder: { id: 101, elapsedTime: '15m' } },
        { id: 3, number: 3, capacity: 6, status: 'AVAILABLE', currentOrder: null },
        { id: 4, number: 4, capacity: 4, status: 'OCCUPIED', currentOrder: { id: 102, elapsedTime: '25m' } },
        { id: 5, number: 5, capacity: 2, status: 'RESERVED', currentOrder: null },
        { id: 6, number: 6, capacity: 8, status: 'AVAILABLE', currentOrder: null },
        { id: 7, number: 7, capacity: 4, status: 'CLEANING', currentOrder: null },
        { id: 8, number: 8, capacity: 2, status: 'OCCUPIED', currentOrder: { id: 103, elapsedTime: '10m' } }
      ]
  
      onMounted(() => {
        loadTables()
      })
  
      const loadTables = () => {
        loading.value = true
        // Simulate API call
        setTimeout(() => {
          tables.value = mockTables
          loading.value = false
        }, 500)
      }
  
      const refreshTables = () => {
        loadTables()
        $q.notify({
          type: 'positive',
          message: 'Tables refreshed'
        })
      }
  
      const getStatusIcon = (status) => {
        const icons = {
          'AVAILABLE': 'event_available',
          'OCCUPIED': 'event_busy',
          'RESERVED': 'event_note',
          'CLEANING': 'clean_hands'
        }
        return icons[status] || 'help'
      }
  
      const selectTable = (table) => {
        if (table.status === 'AVAILABLE') {
          router.push(`/waiter/order/${table.id}`)
        } else if (table.status === 'OCCUPIED') {
          $q.notify({
            message: `Table ${table.number} is currently occupied`,
            type: 'info'
          })
        }
      }
  
      const seatTable = (tableId) => {
        router.push(`/waiter/order/${tableId}`)
      }
  
      const viewOrder = (orderId) => {
        $q.notify({
          message: `Viewing order #${orderId}`,
          type: 'info'
        })
        // In real app, navigate to order details
      }
  
      const checkoutTable = (tableId) => {
        $q.notify({
          message: `Processing checkout for table ${tableId}`,
          type: 'info'
        })
        // In real app, process checkout
      }
  
      return {
        tables,
        loading,
        refreshTables,
        getStatusIcon,
        selectTable,
        seatTable,
        viewOrder,
        checkoutTable
      }
    }
  }
  </script>
  
  <style scoped>
  .table-management {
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
  
  .table-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
  }
  
  .table-card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 3px solid transparent;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  .table-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  .table-card.status-available {
    border-color: #4CAF50;
  }
  
  .table-card.status-occupied {
    border-color: #FF9800;
  }
  
  .table-card.status-reserved {
    border-color: #2196F3;
  }
  
  .table-card.status-cleaning {
    border-color: #F44336;
  }
  
  .table-number {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 5px;
  }
  
  .table-capacity {
    font-size: 0.9rem;
    color: #666;
    margin-bottom: 10px;
  }
  
  .table-status {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    margin-bottom: 10px;
    font-weight: 500;
  }
  
  .order-info {
    background: #f5f5f5;
    padding: 8px;
    border-radius: 6px;
    margin-bottom: 10px;
  }
  
  .order-timer {
    font-size: 0.8rem;
    color: #ff9800;
    font-weight: bold;
  }
  
  .table-actions {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  
  .status-legend {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
  }
  
  .legend-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  .status-indicator {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 2px solid;
  }
  
  .status-indicator.available {
    background: #4CAF50;
    border-color: #4CAF50;
  }
  
  .status-indicator.occupied {
    background: #FF9800;
    border-color: #FF9800;
  }
  
  .status-indicator.reserved {
    background: #2196F3;
    border-color: #2196F3;
  }
  
  .status-indicator.cleaning {
    background: #F44336;
    border-color: #F44336;
  }
  </style>