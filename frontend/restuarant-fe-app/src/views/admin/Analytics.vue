<template>
    <div class="analytics">
      <div class="page-header">
        <h1>Analytics & Reports</h1>
        <div class="date-range">
          <q-input v-model="dateRange.from" type="date" label="From" outlined dense />
          <q-input v-model="dateRange.to" type="date" label="To" outlined dense />
          <q-btn label="Apply" color="primary" @click="loadAnalytics" />
        </div>
      </div>
  
      <!-- Key Metrics -->
      <div class="metrics-grid">
        <q-card class="metric-card">
          <q-card-section>
            <div class="metric-value">{{ totalOrders }}</div>
            <div class="metric-label">Total Orders</div>
            <div class="metric-trend positive">
              <q-icon name="arrow_upward" />
              +12%
            </div>
          </q-card-section>
        </q-card>
  
        <q-card class="metric-card">
          <q-card-section>
            <div class="metric-value">${{ totalRevenue }}</div>
            <div class="metric-label">Total Revenue</div>
            <div class="metric-trend positive">
              <q-icon name="arrow_upward" />
              +8%
            </div>
          </q-card-section>
        </q-card>
  
        <q-card class="metric-card">
          <q-card-section>
            <div class="metric-value">{{ avgPrepTime }}min</div>
            <div class="metric-label">Avg Prep Time</div>
            <div class="metric-trend negative">
              <q-icon name="arrow_downward" />
              -5%
            </div>
          </q-card-section>
        </q-card>
  
        <q-card class="metric-card">
          <q-card-section>
            <div class="metric-value">{{ onTimeRate }}%</div>
            <div class="metric-label">On Time Rate</div>
            <div class="metric-trend positive">
              <q-icon name="arrow_upward" />
              +3%
            </div>
          </q-card-section>
        </q-card>
      </div>
  
      <!-- Charts Section -->
      <div class="charts-section">
        <div class="chart-row">
          <q-card class="chart-card">
            <q-card-section>
              <div class="chart-title">Orders Over Time</div>
              <div class="chart-placeholder">
                <q-icon name="bar_chart" size="xl" color="grey" />
                <p>Orders chart would be displayed here</p>
              </div>
            </q-card-section>
          </q-card>
  
          <q-card class="chart-card">
            <q-card-section>
              <div class="chart-title">Revenue by Hour</div>
              <div class="chart-placeholder">
                <q-icon name="show_chart" size="xl" color="grey" />
                <p>Revenue chart would be displayed here</p>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
  
      <!-- Popular Items -->
      <div class="popular-items">
        <h2>Popular Menu Items</h2>
        <q-card>
          <q-card-section>
            <div class="items-list">
              <div 
                v-for="item in popularItems" 
                :key="item.id"
                class="popular-item"
              >
                <div class="item-rank">#{{ item.rank }}</div>
                <div class="item-name">{{ item.name }}</div>
                <div class="item-orders">{{ item.orders }} orders</div>
                <div class="item-revenue">${{ item.revenue }}</div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </template>
  
  <script>
  import { ref } from 'vue'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'Analytics',
    setup() {
      const $q = useQuasar()
      
      const dateRange = ref({
        from: new Date().toISOString().split('T')[0],
        to: new Date().toISOString().split('T')[0]
      })
  
      // Mock data
      const totalOrders = ref(127)
      const totalRevenue = ref('2,845')
      const avgPrepTime = ref(18)
      const onTimeRate = ref(92)
  
      const popularItems = ref([
        { id: 1, rank: 1, name: 'Margherita Pizza', orders: 45, revenue: 673.55 },
        { id: 2, rank: 2, name: 'Burger', orders: 38, revenue: 645.62 },
        { id: 3, rank: 3, name: 'Caesar Salad', orders: 32, revenue: 415.68 },
        { id: 4, rank: 4, name: 'Pasta Carbonara', orders: 28, revenue: 532.72 },
        { id: 5, rank: 5, name: 'Chocolate Cake', orders: 25, revenue: 199.75 }
      ])
  
      const loadAnalytics = () => {
        $q.notify({
          type: 'positive',
          message: 'Analytics data refreshed'
        })
      }
  
      return {
        dateRange,
        totalOrders,
        totalRevenue,
        avgPrepTime,
        onTimeRate,
        popularItems,
        loadAnalytics
      }
    }
  }
  </script>
  
  <style scoped>
  .analytics {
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
  
  .date-range {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  
  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
  }
  
  .metric-card {
    transition: transform 0.2s ease;
  }
  
  .metric-card:hover {
    transform: translateY(-5px);
  }
  
  .metric-value {
    font-size: 2.5rem;
    font-weight: bold;
    color: #1976d2;
    margin-bottom: 5px;
  }
  
  .metric-label {
    font-size: 14px;
    color: #666;
    margin-bottom: 5px;
  }
  
  .metric-trend {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    font-weight: 500;
  }
  
  .metric-trend.positive {
    color: #21ba45;
  }
  
  .metric-trend.negative {
    color: #c10015;
  }
  
  .charts-section {
    margin-bottom: 40px;
  }
  
  .chart-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  
  .chart-card {
    min-height: 300px;
  }
  
  .chart-title {
    font-size: 1.2rem;
    font-weight: 500;
    margin-bottom: 15px;
    color: #333;
  }
  
  .chart-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: #666;
    text-align: center;
  }
  
  .popular-items h2 {
    margin-bottom: 20px;
    color: #333;
  }
  
  .items-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .popular-item {
    display: grid;
    grid-template-columns: 50px 1fr 100px 100px;
    gap: 15px;
    align-items: center;
    padding: 10px;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .popular-item:last-child {
    border-bottom: none;
  }
  
  .item-rank {
    font-weight: bold;
    color: #1976d2;
    font-size: 1.1rem;
  }
  
  .item-name {
    font-weight: 500;
  }
  
  .item-orders, .item-revenue {
    text-align: right;
    color: #666;
  }
  
  .item-revenue {
    font-weight: bold;
    color: #21ba45;
  }
  </style>