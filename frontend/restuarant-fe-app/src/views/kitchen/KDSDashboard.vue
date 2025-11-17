<template>
    <div class="kds-dashboard">
      <div class="dashboard-header">
        <h2>Kitchen Display System</h2>
        <div class="controls">
          <q-btn label="Refresh" @click="refresh" />
        </div>
      </div>
      
      <div class="kot-board">
        <div class="kot-column">
          <div class="column-header">
            <h3>NEW</h3>
            <span class="count">{{ newKOTs.length }}</span>
          </div>
          <div class="kot-list">
            <div v-for="kot in newKOTs" :key="kot.id" class="kot-card">
              <div class="kot-header">
                <strong>KOT #{{ kot.id }}</strong>
                <span class="table">Table {{ kot.tableNumber }}</span>
              </div>
              <div class="kot-time">{{ formatTime(kot.createdAt) }}</div>
              <div class="kot-items">
                <div v-for="item in kot.items" :key="item.id" class="kot-item">
                  {{ item.quantity }}x {{ item.name }}
                </div>
              </div>
              <q-btn label="Start Prep" color="primary" @click="startKOT(kot.id)" />
            </div>
          </div>
        </div>
        
        <div class="kot-column">
          <div class="column-header">
            <h3>IN PREPARATION</h3>
            <span class="count">{{ inPrepKOTs.length }}</span>
          </div>
          <div class="kot-list">
            <div v-for="kot in inPrepKOTs" :key="kot.id" class="kot-card">
              <div class="kot-header">
                <strong>KOT #{{ kot.id }}</strong>
                <span class="table">Table {{ kot.tableNumber }}</span>
              </div>
              <div class="kot-time">Started: {{ formatTime(kot.startedAt) }}</div>
              <q-btn label="Mark Ready" color="positive" @click="completeKOT(kot.id)" />
            </div>
          </div>
        </div>
        
        <div class="kot-column">
          <div class="column-header">
            <h3>READY</h3>
            <span class="count">{{ readyKOTs.length }}</span>
          </div>
          <div class="kot-list">
            <div v-for="kot in readyKOTs" :key="kot.id" class="kot-card">
              <div class="kot-header">
                <strong>KOT #{{ kot.id }}</strong>
                <span class="table">Table {{ kot.tableNumber }}</span>
              </div>
              <div class="kot-time">Ready: {{ formatTime(kot.completedAt) }}</div>
              <q-btn label="Mark Served" @click="serveKOT(kot.id)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { computed, onMounted } from 'vue'
  import { useKitchenStore } from '@/stores/kitchen'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'KDSDashboard',
    setup() {
      const $q = useQuasar()
      const kitchenStore = useKitchenStore()
  
      const newKOTs = computed(() => kitchenStore.getKOTsByStatus('NEW'))
      const inPrepKOTs = computed(() => kitchenStore.getKOTsByStatus('IN_PREPARATION'))
      const readyKOTs = computed(() => kitchenStore.getKOTsByStatus('READY'))
  
      onMounted(() => {
        kitchenStore.loadKitchenData(1)
      })
  
      const formatTime = (timestamp) => {
        if (!timestamp) return 'N/A'
        return new Date(timestamp).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }
  
      const startKOT = async (kotId) => {
        try {
          await kitchenStore.updateKOTStatus(kotId, 'IN_PREPARATION')
          $q.notify({
            type: 'positive',
            message: 'KOT started preparation'
          })
        } catch (error) {
          $q.notify({
            type: 'negative',
            message: 'Failed to start KOT'
          })
        }
      }
  
      const completeKOT = async (kotId) => {
        try {
          await kitchenStore.updateKOTStatus(kotId, 'READY')
          $q.notify({
            type: 'positive',
            message: 'KOT marked as ready'
          })
        } catch (error) {
          $q.notify({
            type: 'negative',
            message: 'Failed to complete KOT'
          })
        }
      }
  
      const serveKOT = async (kotId) => {
        try {
          await kitchenStore.updateKOTStatus(kotId, 'COMPLETED')
          $q.notify({
            type: 'positive',
            message: 'KOT marked as served'
          })
        } catch (error) {
          $q.notify({
            type: 'negative',
            message: 'Failed to serve KOT'
          })
        }
      }
  
      const refresh = () => {
        kitchenStore.loadKitchenData(1)
      }
  
      return {
        newKOTs,
        inPrepKOTs,
        readyKOTs,
        formatTime,
        startKOT,
        completeKOT,
        serveKOT,
        refresh
      }
    }
  }
  </script>
  
  <style scoped>
  .kds-dashboard {
    padding: 20px;
    height: 100%;
    background: #1a1a1a;
    color: white;
  }
  
  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  
  .kot-board {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 20px;
    height: calc(100% - 80px);
  }
  
  .kot-column {
    background: #2d2d2d;
    border-radius: 8px;
    padding: 15px;
  }
  
  .column-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    padding-bottom: 10px;
    border-bottom: 1px solid #444;
  }
  
  .column-header h3 {
    margin: 0;
    font-size: 1.2rem;
  }
  
  .count {
    background: #444;
    padding: 4px 8px;
    border-radius: 12px;
    font-size: 0.9rem;
  }
  
  .kot-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
    max-height: calc(100vh - 200px);
    overflow-y: auto;
  }
  
  .kot-card {
    background: #3d3d3d;
    padding: 15px;
    border-radius: 6px;
    border-left: 4px solid #2196f3;
  }
  
  .kot-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  
  .table {
    font-size: 0.9rem;
    opacity: 0.8;
  }
  
  .kot-time {
    font-size: 0.8rem;
    opacity: 0.7;
    margin-bottom: 10px;
  }
  
  .kot-items {
    margin-bottom: 10px;
  }
  
  .kot-item {
    padding: 4px 0;
    font-size: 0.9rem;
    border-bottom: 1px solid #444;
  }
  
  .kot-item:last-child {
    border-bottom: none;
  }
  </style>