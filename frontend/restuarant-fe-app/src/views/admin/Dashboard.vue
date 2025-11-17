<template>
    <div class="admin-dashboard">
      <div class="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div class="current-restaurant">
          {{ restaurant?.name }}
        </div>
      </div>
  
      <!-- Quick Stats -->
      <div class="stats-grid">
        <q-card class="stat-card">
          <q-card-section>
            <div class="stat-value">{{ todayOrders }}</div>
            <div class="stat-label">Today's Orders</div>
            <q-icon name="receipt" class="stat-icon" />
          </q-card-section>
        </q-card>
  
        <q-card class="stat-card">
          <q-card-section>
            <div class="stat-value">${{ todayRevenue }}</div>
            <div class="stat-label">Today's Revenue</div>
            <q-icon name="attach_money" class="stat-icon" />
          </q-card-section>
        </q-card>
  
        <q-card class="stat-card">
          <q-card-section>
            <div class="stat-value">{{ avgPrepTime }}min</div>
            <div class="stat-label">Avg Prep Time</div>
            <q-icon name="schedule" class="stat-icon" />
          </q-card-section>
        </q-card>
  
        <q-card class="stat-card">
          <q-card-section>
            <div class="stat-value">{{ onTimeRate }}%</div>
            <div class="stat-label">On Time Rate</div>
            <q-icon name="check_circle" class="stat-icon" />
          </q-card-section>
        </q-card>
      </div>
  
      <!-- Quick Actions -->
      <div class="quick-actions">
        <h2>Quick Actions</h2>
        <div class="actions-grid">
          <q-card class="action-card" @click="$router.push('/admin/menu')">
            <q-card-section class="text-center">
              <q-icon name="restaurant_menu" size="xl" color="primary" />
              <div class="action-title">Manage Menu</div>
              <div class="action-description">Add, edit, or remove menu items</div>
            </q-card-section>
          </q-card>
  
          <q-card class="action-card" @click="$router.push('/admin/stations')">
            <q-card-section class="text-center">
              <q-icon name="kitchen" size="xl" color="secondary" />
              <div class="action-title">Kitchen Stations</div>
              <div class="action-description">Configure kitchen stations</div>
            </q-card-section>
          </q-card>
  
          <q-card class="action-card" @click="$router.push('/admin/users')">
            <q-card-section class="text-center">
              <q-icon name="people" size="xl" color="accent" />
              <div class="action-title">User Management</div>
              <div class="action-description">Manage staff accounts</div>
            </q-card-section>
          </q-card>
  
          <q-card class="action-card" @click="$router.push('/admin/analytics')">
            <q-card-section class="text-center">
              <q-icon name="analytics" size="xl" color="positive" />
              <div class="action-title">Analytics</div>
              <div class="action-description">View reports and insights</div>
            </q-card-section>
          </q-card>
        </div>
      </div>
  
      <!-- Recent Activity -->
      <div class="recent-activity">
        <h2>Recent Activity</h2>
        <q-card>
          <q-card-section>
            <div class="activity-list">
              <div 
                v-for="activity in recentActivities" 
                :key="activity.id"
                class="activity-item"
              >
                <q-icon :name="activity.icon" :color="activity.color" />
                <div class="activity-content">
                  <div class="activity-text">{{ activity.text }}</div>
                  <div class="activity-time">{{ activity.time }}</div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, computed } from 'vue'
  import { useAuthStore } from '@/stores/auth'
  
  export default {
    name: 'AdminDashboard',
    setup() {
      const authStore = useAuthStore()
  
      // Mock data for demo
      const todayOrders = ref(45)
      const todayRevenue = ref('1,245')
      const avgPrepTime = ref(18)
      const onTimeRate = ref(92)
  
      const recentActivities = ref([
        {
          id: 1,
          icon: 'receipt',
          color: 'primary',
          text: 'New order #124 placed for Table 5',
          time: '5 minutes ago'
        },
        {
          id: 2,
          icon: 'kitchen',
          color: 'secondary',
          text: 'KOT #123 marked as ready',
          time: '12 minutes ago'
        },
        {
          id: 3,
          icon: 'person_add',
          color: 'accent',
          text: 'New waiter account created',
          time: '1 hour ago'
        },
        {
          id: 4,
          icon: 'restaurant_menu',
          color: 'positive',
          text: 'Menu item "Caesar Salad" updated',
          time: '2 hours ago'
        }
      ])
  
      const restaurant = computed(() => authStore.currentRestaurant)
  
      return {
        todayOrders,
        todayRevenue,
        avgPrepTime,
        onTimeRate,
        recentActivities,
        restaurant
      }
    }
  }
  </script>
  
  <style scoped>
  .admin-dashboard {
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
  
  .current-restaurant {
    font-size: 18px;
    color: #666;
    font-weight: 500;
  }
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
  }
  
  .stat-card {
    position: relative;
    transition: transform 0.2s ease;
  }
  
  .stat-card:hover {
    transform: translateY(-5px);
  }
  
  .stat-value {
    font-size: 2.5rem;
    font-weight: bold;
    color: #1976d2;
    margin-bottom: 5px;
  }
  
  .stat-label {
    font-size: 14px;
    color: #666;
  }
  
  .stat-icon {
    position: absolute;
    top: 20px;
    right: 20px;
    font-size: 2rem;
    opacity: 0.3;
  }
  
  .quick-actions {
    margin-bottom: 40px;
  }
  
  .quick-actions h2 {
    margin-bottom: 20px;
    color: #333;
  }
  
  .actions-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .action-card {
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .action-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  .action-title {
    font-size: 18px;
    font-weight: 500;
    margin: 10px 0 5px 0;
  }
  
  .action-description {
    font-size: 14px;
    color: #666;
  }
  
  .recent-activity h2 {
    margin-bottom: 20px;
    color: #333;
  }
  
  .activity-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .activity-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 10px 0;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .activity-item:last-child {
    border-bottom: none;
  }
  
  .activity-content {
    flex: 1;
  }
  
  .activity-text {
    font-weight: 500;
    margin-bottom: 2px;
  }
  
  .activity-time {
    font-size: 12px;
    color: #666;
  }
  </style>