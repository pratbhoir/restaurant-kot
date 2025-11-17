<template>
    <div class="station-detail">
      <div class="detail-header">
        <q-btn icon="arrow_back" flat @click="$router.push('/kitchen/dashboard')" />
        <div class="station-title">
          <h1>{{ station.name }}</h1>
          <div class="station-status">
            <q-badge :color="station.isActive ? 'positive' : 'grey'">
              {{ station.isActive ? 'Active' : 'Inactive' }}
            </q-badge>
            <span class="capacity">Capacity: {{ station.currentLoad }}/{{ station.capacity }}</span>
          </div>
        </div>
        <div class="header-actions">
          <q-btn 
            label="Refresh" 
            icon="refresh" 
            @click="refreshStation" 
            color="primary"
          />
        </div>
      </div>
  
      <div class="station-content">
        <!-- Current Items -->
        <div class="current-items-section">
          <h2>Current Items</h2>
          <div class="items-list">
            <div 
              v-for="item in currentItems" 
              :key="item.id"
              class="station-item-card"
            >
              <div class="item-header">
                <div class="item-info">
                  <strong>{{ item.quantity }}x {{ item.name }}</strong>
                  <span class="order-info">Order #{{ item.orderId }} • Table {{ item.tableNumber }}</span>
                </div>
                <div class="item-status">
                  <q-badge :color="getStatusColor(item.status)">
                    {{ item.status }}
                  </q-badge>
                </div>
              </div>
              
              <div class="item-progress">
                <div class="progress-info">
                  <span>Progress: {{ item.progress }}%</span>
                  <span>Time: {{ item.elapsedTime }}/{{ item.estimatedTime }}min</span>
                </div>
                <q-linear-progress 
                  :value="item.progress / 100" 
                  :color="getProgressColor(item.progress)"
                  size="10px"
                />
              </div>
  
              <div class="item-actions">
                <q-btn 
                  v-if="item.status === 'PENDING'"
                  label="Start" 
                  color="primary" 
                  size="sm"
                  @click="startItem(item.id)"
                />
                <q-btn 
                  v-if="item.status === 'IN_PREPARATION'"
                  label="Complete" 
                  color="positive" 
                  size="sm"
                  @click="completeItem(item.id)"
                />
                <q-btn 
                  icon="schedule" 
                  size="sm" 
                  flat
                  @click="delayItem(item.id)"
                />
              </div>
            </div>
          </div>
        </div>
  
        <!-- Upcoming Items -->
        <div class="upcoming-items-section">
          <h2>Upcoming Items</h2>
          <div class="upcoming-list">
            <div 
              v-for="item in upcomingItems" 
              :key="item.id"
              class="upcoming-item"
            >
              <div class="upcoming-info">
                <div class="item-name">{{ item.quantity }}x {{ item.name }}</div>
                <div class="order-details">Order #{{ item.orderId }} • Table {{ item.tableNumber }}</div>
              </div>
              <div class="estimated-time">
                Est. Start: {{ item.estimatedStart }}
              </div>
            </div>
          </div>
        </div>
  
        <!-- Station Statistics -->
        <div class="station-stats">
          <h2>Station Statistics</h2>
          <div class="stats-grid">
            <q-card class="stat-card">
              <q-card-section>
                <div class="stat-value">{{ stats.itemsCompletedToday }}</div>
                <div class="stat-label">Items Completed Today</div>
              </q-card-section>
            </q-card>
            
            <q-card class="stat-card">
              <q-card-section>
                <div class="stat-value">{{ stats.avgCompletionTime }}min</div>
                <div class="stat-label">Avg Completion Time</div>
              </q-card-section>
            </q-card>
            
            <q-card class="stat-card">
              <q-card-section>
                <div class="stat-value">{{ stats.efficiency }}%</div>
                <div class="stat-label">Efficiency</div>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, computed, onMounted } from 'vue'
  import { useQuasar } from 'quasar'
  import { useRoute } from 'vue-router'
  
  export default {
    name: 'StationDetail',
    setup() {
      const $q = useQuasar()
      const route = useRoute()
      
      const stationId = route.params.stationId
  
      // Mock station data
      const station = ref({
        id: stationId,
        name: 'Grill Station',
        capacity: 2,
        currentLoad: 1,
        isActive: true
      })
  
      // Mock items data
      const items = ref([
        {
          id: 1,
          name: 'Burger',
          quantity: 2,
          orderId: 101,
          tableNumber: 4,
          status: 'IN_PREPARATION',
          progress: 65,
          elapsedTime: 8,
          estimatedTime: 12
        },
        {
          id: 2,
          name: 'Steak',
          quantity: 1,
          orderId: 102,
          tableNumber: 2,
          status: 'PENDING',
          progress: 0,
          elapsedTime: 0,
          estimatedTime: 15
        }
      ])
  
      const upcomingItems = ref([
        {
          id: 3,
          name: 'Chicken Breast',
          quantity: 1,
          orderId: 103,
          tableNumber: 5,
          estimatedStart: '15:30'
        },
        {
          id: 4,
          name: 'Fish Fillet',
          quantity: 2,
          orderId: 104,
          tableNumber: 3,
          estimatedStart: '15:45'
        }
      ])
  
      const stats = ref({
        itemsCompletedToday: 24,
        avgCompletionTime: 14,
        efficiency: 92
      })
  
      const currentItems = computed(() => 
        items.value.filter(item => item.status !== 'COMPLETED')
      )
  
      const getStatusColor = (status) => {
        const colors = {
          'PENDING': 'orange',
          'IN_PREPARATION': 'purple',
          'READY': 'green',
          'COMPLETED': 'grey'
        }
        return colors[status] || 'blue'
      }
  
      const getProgressColor = (progress) => {
        if (progress < 30) return 'negative'
        if (progress < 70) return 'warning'
        return 'positive'
      }
  
      const startItem = (itemId) => {
        const item = items.value.find(i => i.id === itemId)
        if (item) {
          item.status = 'IN_PREPARATION'
          $q.notify({
            type: 'positive',
            message: `Started preparing ${item.name}`
          })
        }
      }
  
      const completeItem = (itemId) => {
        const item = items.value.find(i => i.id === itemId)
        if (item) {
          item.status = 'READY'
          item.progress = 100
          $q.notify({
            type: 'positive',
            message: `${item.name} marked as ready`
          })
        }
      }
  
      const delayItem = (itemId) => {
        $q.notify({
          message: 'Item delayed',
          type: 'warning'
        })
      }
  
      const refreshStation = () => {
        $q.notify({
          type: 'info',
          message: 'Station data refreshed'
        })
      }
  
      onMounted(() => {
        // Load station data based on stationId
        console.log('Loading station:', stationId)
      })
  
      return {
        station,
        items,
        upcomingItems,
        stats,
        currentItems,
        getStatusColor,
        getProgressColor,
        startItem,
        completeItem,
        delayItem,
        refreshStation
      }
    }
  }
  </script>
  
  <style scoped>
  .station-detail {
    padding: 20px;
    background: #1a1a1a;
    color: white;
    min-height: 100vh;
  }
  
  .detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid #444;
  }
  
  .station-title h1 {
    margin: 0 0 10px 0;
    color: white;
  }
  
  .station-status {
    display: flex;
    align-items: center;
    gap: 15px;
  }
  
  .capacity {
    color: #ccc;
    font-size: 0.9rem;
  }
  
  .station-content {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 30px;
  }
  
  .current-items-section,
  .upcoming-items-section,
  .station-stats {
    background: #2d2d2d;
    padding: 20px;
    border-radius: 8px;
  }
  
  .current-items-section {
    grid-column: 1 / -1;
  }
  
  .upcoming-items-section {
    grid-column: 1;
  }
  
  .station-stats {
    grid-column: 2;
  }
  
  h2 {
    margin: 0 0 20px 0;
    color: white;
    font-size: 1.3rem;
  }
  
  .items-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .station-item-card {
    background: #3d3d3d;
    padding: 15px;
    border-radius: 6px;
    border-left: 4px solid #2196f3;
  }
  
  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 10px;
  }
  
  .item-info {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  
  .order-info {
    font-size: 0.9rem;
    color: #ccc;
  }
  
  .item-progress {
    margin-bottom: 10px;
  }
  
  .progress-info {
    display: flex;
    justify-content: space-between;
    font-size: 0.9rem;
    margin-bottom: 5px;
    color: #ccc;
  }
  
  .item-actions {
    display: flex;
    gap: 8px;
  }
  
  .upcoming-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .upcoming-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background: #3d3d3d;
    border-radius: 6px;
    border-left: 4px solid #ff9800;
  }
  
  .upcoming-info {
    flex: 1;
  }
  
  .item-name {
    font-weight: 500;
    margin-bottom: 3px;
  }
  
  .order-details {
    font-size: 0.8rem;
    color: #ccc;
  }
  
  .estimated-time {
    font-size: 0.9rem;
    color: #ff9800;
  }
  
  .stats-grid {
    display: grid;
    gap: 15px;
  }
  
  .stat-card {
    background: #3d3d3d;
    color: white;
  }
  
  .stat-value {
    font-size: 2rem;
    font-weight: bold;
    color: #2196f3;
    margin-bottom: 5px;
  }
  
  .stat-label {
    font-size: 0.9rem;
    color: #ccc;
  }
  </style>