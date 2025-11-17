<template>
  <div class="waiter-dashboard">
    <div class="dashboard-header">
      <h1>Waiter Dashboard</h1>
      <div class="user-info">
        Welcome, {{ user?.name }} ({{ user?.role }})
      </div>
    </div>

    <div class="quick-actions q-mb-lg">
      <q-card class="action-card">
        <q-card-section class="text-center">
          <q-icon name="table_restaurant" size="xl" color="primary" />
          <div class="action-title">Manage Tables</div>
          <q-btn 
            label="View Tables" 
            color="primary" 
            @click="$router.push('/waiter/tables')"
          />
        </q-card-section>
      </q-card>

      <q-card class="action-card">
        <q-card-section class="text-center">
          <q-icon name="receipt_long" size="xl" color="secondary" />
          <div class="action-title">Active Orders</div>
          <q-btn 
            label="View Orders" 
            color="secondary" 
            @click="$router.push('/waiter/orders')"
          />
        </q-card-section>
      </q-card>

      <q-card class="action-card">
        <q-card-section class="text-center">
          <q-icon name="add_circle" size="xl" color="positive" />
          <div class="action-title">New Order</div>
          <q-btn 
            label="Create Order" 
            color="positive" 
            @click="$router.push('/waiter/order/new')"
          />
        </q-card-section>
      </q-card>
    </div>

    <div class="stats-section">
      <q-card>
        <q-card-section>
          <h3>Today's Summary</h3>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value">12</div>
              <div class="stat-label">Active Tables</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">8</div>
              <div class="stat-label">Pending Orders</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">$1,245</div>
              <div class="stat-label">Today's Revenue</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">4.8</div>
              <div class="stat-label">Avg Rating</div>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'WaiterDashboard',
  setup() {
    const authStore = useAuthStore()

    const user = computed(() => authStore.user)
    const restaurant = computed(() => authStore.currentRestaurant)

    return {
      user,
      restaurant
    }
  }
}
</script>

<style scoped>
.waiter-dashboard {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.dashboard-header h1 {
  margin: 0;
  color: #1976d2;
}

.user-info {
  font-size: 16px;
  color: #666;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.action-card {
  transition: transform 0.2s ease;
  cursor: pointer;
}

.action-card:hover {
  transform: translateY(-5px);
}

.action-title {
  font-size: 18px;
  font-weight: 500;
  margin: 10px 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.stat-item {
  text-align: center;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #1976d2;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}
</style>