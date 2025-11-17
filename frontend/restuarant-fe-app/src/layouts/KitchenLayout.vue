<template>
    <div class="kitchen-layout">
      <div class="kds-header">
        <div class="kitchen-info">
          <h1>Kitchen Display</h1>
          <div class="current-time">{{ currentTime }}</div>
        </div>
        <div class="kds-stats">
          <div class="stat">
            <div class="value">{{ pendingKOTsCount }}</div>
            <div class="label">Pending</div>
          </div>
          <div class="stat">
            <div class="value">{{ averageWaitTime }}min</div>
            <div class="label">Avg Wait</div>
          </div>
        </div>
        <div class="header-actions">
          <q-btn icon="refresh" flat @click="refresh" />
          <q-btn icon="logout" flat @click="logout" />
        </div>
      </div>
      
      <main class="kds-main">
        <router-view />
      </main>
    </div>
  </template>
  
  <script>
  import { ref, onMounted, onUnmounted, computed } from 'vue'
  import { useAuthStore } from '@/stores/auth'
  import { useKitchenStore } from '@/stores/kitchen'
  
  export default {
    name: 'KitchenLayout',
    setup() {
      const authStore = useAuthStore()
      const kitchenStore = useKitchenStore()
      
      const currentTime = ref('')
      let timeInterval
  
      const updateTime = () => {
        currentTime.value = new Date().toLocaleTimeString()
      }
  
      onMounted(() => {
        timeInterval = setInterval(updateTime, 1000)
        updateTime()
        
        // Load kitchen data for demo (using kitchen ID 1)
        kitchenStore.loadKitchenData(1)
      })
  
      onUnmounted(() => {
        if (timeInterval) {
          clearInterval(timeInterval)
        }
      })
  
      const refresh = () => {
        kitchenStore.loadKitchenData(1)
      }
  
      const logout = () => {
        authStore.logout()
      }
  
      return {
        currentTime,
        refresh,
        logout,
        pendingKOTsCount: computed(() => kitchenStore.pendingKOTsCount),
        averageWaitTime: computed(() => kitchenStore.averageWaitTime)
      }
    }
  }
  </script>
  
  <style scoped>
  .kitchen-layout {
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: #1a1a1a;
    color: white;
  }
  
  .kds-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 20px;
    background: #2d2d2d;
    border-bottom: 2px solid #444;
  }
  
  .kitchen-info h1 {
    margin: 0;
    font-size: 1.5rem;
  }
  
  .current-time {
    font-size: 0.9rem;
    opacity: 0.8;
  }
  
  .kds-stats {
    display: flex;
    gap: 20px;
  }
  
  .stat {
    text-align: center;
  }
  
  .stat .value {
    font-size: 1.5rem;
    font-weight: bold;
  }
  
  .stat .label {
    font-size: 0.8rem;
    opacity: 0.8;
  }
  
  .kds-main {
    flex: 1;
    overflow: hidden;
  }
  </style>