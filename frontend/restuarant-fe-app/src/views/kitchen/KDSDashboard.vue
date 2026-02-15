<template>
  <div class="kds-dashboard">
    <!-- Header with Controls -->
    <div class="dashboard-header">
      <div class="header-left">
        <h2 class="dashboard-title">Kitchen Display System</h2>
        <div class="kitchen-info">
          <q-chip v-if="currentKitchen" color="primary" text-color="white" icon="restaurant_menu">
            {{ currentKitchen.name }}
          </q-chip>
          <q-chip color="green" text-color="white" icon="schedule">
            Avg Wait: {{ averageWaitTime }}min
          </q-chip>
        </div>
      </div>
      
      <div class="header-controls">
        <q-select
          v-model="selectedKitchen"
          :options="availableKitchens"
          label="Select Kitchen"
          option-label="name"
          option-value="id"
          emit-value
          map-options
          dense
          outlined
          class="control-select"
          @update:model-value="onKitchenChange"
        />
        
        <q-select
          v-model="selectedStation"
          :options="availableStations"
          label="Select Station"
          option-label="name"
          option-value="id"
          emit-value
          map-options
          dense
          outlined
          class="control-select"
        >
          <template v-slot:option="scope">
            <q-item v-bind="scope.itemProps">
              <q-item-section>
                <q-item-label>{{ scope.opt.name }}</q-item-label>
                <q-item-label caption>
                  {{ scope.opt.type }} • Capacity: {{ scope.opt.capacity }}
                  <q-badge :color="getWorkloadColor(scope.opt.workload)" class="q-ml-sm">
                    {{ scope.opt.workload }}%
                  </q-badge>
                </q-item-label>
              </q-item-section>
            </q-item>
          </template>
        </q-select>

        <q-btn 
          icon="refresh" 
          label="Refresh" 
          color="primary" 
          @click="refresh" 
          :loading="loading"
        />
      </div>
    </div>

    <!-- KOT Board -->
    <div class="kot-board">
      <!-- New Orders Column -->
      <div class="kot-column new-column">
        <div class="column-header">
          <div class="column-title">
            <q-icon name="add_circle" size="sm" />
            <h3>NEW ORDERS</h3>
          </div>
          <div class="column-stats">
            <q-badge color="blue" class="count-badge">
              {{ newKOTs.length }}
            </q-badge>
          </div>
        </div>
        
        <draggable 
          :list="newKOTs"
          group="kots"
          item-key="id"
          class="kot-list"
          @end="onKOTMove"
          :disabled="!dragEnabled"
        >
          <template #item="{ element: kot }">
            <KOTCard 
              :kot="kot" 
              :current-station="selectedStation"
              @status-change="handleStatusChange"
              @item-progress="handleItemProgress"
            />
          </template>
        </draggable>
      </div>

      <!-- In Preparation Column -->
      <div class="kot-column preparation-column">
        <div class="column-header">
          <div class="column-title">
            <q-icon name="schedule" size="sm" />
            <h3>IN PREPARATION</h3>
          </div>
          <div class="column-stats">
            <q-badge color="orange" class="count-badge">
              {{ inPrepKOTs.length }}
            </q-badge>
            <q-linear-progress 
              v-if="inPrepKOTs.length > 0"
              :value="inPrepProgress / 100" 
              color="orange" 
              class="q-mt-xs"
              size="4px"
            />
          </div>
        </div>
        
        <draggable 
          :list="inPrepKOTs"
          group="kots"
          item-key="id"
          class="kot-list"
          @end="onKOTMove"
          :disabled="!dragEnabled"
        >
          <template #item="{ element: kot }">
            <KOTCard 
              :kot="kot" 
              :current-station="selectedStation"
              @status-change="handleStatusChange"
              @item-progress="handleItemProgress"
            />
          </template>
        </draggable>
      </div>

      <!-- Ready Column -->
      <div class="kot-column ready-column">
        <div class="column-header">
          <div class="column-title">
            <q-icon name="check_circle" size="sm" />
            <h3>READY TO SERVE</h3>
          </div>
          <div class="column-stats">
            <q-badge color="positive" class="count-badge">
              {{ readyKOTs.length }}
            </q-badge>
            <div class="ready-time" v-if="oldestReadyKOT">
              Oldest: {{ formatTime(oldestReadyKOT.completedAt) }}
            </div>
          </div>
        </div>
        
        <draggable 
          :list="readyKOTs"
          group="kots"
          item-key="id"
          class="kot-list"
          @end="onKOTMove"
          :disabled="!dragEnabled"
        >
          <template #item="{ element: kot }">
            <KOTCard 
              :kot="kot" 
              :current-station="selectedStation"
              @status-change="handleStatusChange"
              @item-progress="handleItemProgress"
            />
          </template>
        </draggable>
      </div>
    </div>

    <!-- Quick Actions Footer -->
    <div class="quick-actions">
      <q-btn-toggle
        v-model="viewMode"
        spread
        :options="[
          { label: 'All Stations', value: 'all' },
          { label: 'Current Station', value: 'current' },
          { label: 'Priority Only', value: 'priority' }
        ]"
        class="view-toggle"
      />
      
      <div class="action-buttons">
        <q-toggle
          v-model="dragEnabled"
          label="Drag & Drop"
          color="primary"
        />
        <q-toggle
          v-model="autoRefresh"
          label="Auto Refresh"
          color="primary"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useKitchenStore } from '@/stores/kitchen'
import draggable from 'vuedraggable'
import KOTCard from '@/components/kitchen/KOTCard.vue'

export default {
  name: 'KDSDashboard',
  components: {
    draggable,
    KOTCard
  },
  setup() {
    const $q = useQuasar()
    const kitchenStore = useKitchenStore()

    // Reactive state
    const selectedKitchen = ref(null)
    const selectedStation = ref(null)
    const viewMode = ref('all')
    const dragEnabled = ref(true)
    const autoRefresh = ref(true)
    const refreshInterval = ref(null)

    // Computed properties
    const availableKitchens = computed(() => [
      { id: 1, name: 'Main Kitchen' },
      { id: 2, name: 'Bar Station' },
      { id: 3, name: 'Dessert Station' }
    ])

    const availableStations = computed(() => {
      const baseStations = kitchenStore.stations.map(station => ({
        ...station,
        workload: Math.floor(Math.random() * 100) // Mock workload - replace with real data
      }))
      
      // Add "All Stations" option
      return [{ id: null, name: 'All Stations', type: 'All', capacity: 0, workload: 0 }, ...baseStations]
    })

    const filteredKOTs = computed(() => {
      let kots = kitchenStore.kots

      // Filter by station
      if (selectedStation.value) {
        kots = kots.filter(kot => 
          kot.items.some(item => item.stationId === selectedStation.value)
        )
      }

      // Filter by view mode
      if (viewMode.value === 'priority') {
        kots = kots.filter(kot => kot.priority === 'HIGH')
      }

      return kots
    })

    const newKOTs = computed(() => 
      filteredKOTs.value.filter(kot => kot.status === 'NEW')
    )

    const inPrepKOTs = computed(() => 
      filteredKOTs.value.filter(kot => kot.status === 'IN_PREPARATION')
    )

    const readyKOTs = computed(() => 
      filteredKOTs.value.filter(kot => kot.status === 'READY')
    )

    const inPrepProgress = computed(() => {
      if (inPrepKOTs.value.length === 0) return 0
      const totalProgress = inPrepKOTs.value.reduce((sum, kot) => sum + (kot.progress || 0), 0)
      return Math.round(totalProgress / inPrepKOTs.value.length)
    })

    const oldestReadyKOT = computed(() => {
      if (readyKOTs.value.length === 0) return null
      return readyKOTs.value.reduce((oldest, kot) => 
        !oldest || new Date(kot.completedAt) < new Date(oldest.completedAt) ? kot : oldest
      )
    })

    // Methods
    const formatTime = (timestamp) => {
      if (!timestamp) return 'N/A'
      return new Date(timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const getWorkloadColor = (workload) => {
      if (workload < 50) return 'green'
      if (workload < 80) return 'orange'
      return 'red'
    }

    const onKitchenChange = (kitchenId) => {
      kitchenStore.loadKitchenData(kitchenId)
    }

    const onKOTMove = async (evt) => {
      if (!evt || !evt.item) return
      
      const kotId = evt.item.dataset?.kotId
      const newStatus = evt.to.dataset?.status
      
      if (!kotId || !newStatus) return

      try {
        await kitchenStore.updateKOTStatus(kotId, newStatus)
        $q.notify({
          type: 'positive',
          message: `KOT moved to ${newStatus.toLowerCase()}`
        })
      } catch (error) {
        $q.notify({
          type: 'negative',
          message: 'Failed to update KOT status'
        })
        // Revert the drag operation
        evt.from.insertBefore(evt.item, evt.from.children[evt.oldIndex])
      }
    }

    const handleStatusChange = async (kotId, newStatus) => {
      try {
        await kitchenStore.updateKOTStatus(kotId, newStatus)
      } catch (error) {
        $q.notify({
          type: 'negative',
          message: 'Failed to update KOT status'
        })
      }
    }

    const handleItemProgress = (itemId, progress) => {
      // Handle individual item progress updates
      console.log(`Item ${itemId} progress: ${progress}%`)
    }

    const refresh = () => {
      if (selectedKitchen.value) {
        kitchenStore.loadKitchenData(selectedKitchen.value)
      }
    }

    const startAutoRefresh = () => {
      if (autoRefresh.value) {
        refreshInterval.value = setInterval(refresh, 30000) // Refresh every 30 seconds
      }
    }

    const stopAutoRefresh = () => {
      if (refreshInterval.value) {
        clearInterval(refreshInterval.value)
        refreshInterval.value = null
      }
    }

    // Lifecycle
    onMounted(() => {
      selectedKitchen.value = 1 // Default to first kitchen
      kitchenStore.loadKitchenData(selectedKitchen.value)
      kitchenStore.connectWebSocket()
      startAutoRefresh()
    })

    onUnmounted(() => {
      stopAutoRefresh()
      kitchenStore.disconnectWebSocket()
    })

    // Watchers
    watch(autoRefresh, (newVal) => {
      if (newVal) {
        startAutoRefresh()
      } else {
        stopAutoRefresh()
      }
    })

    return {
      // State
      selectedKitchen,
      selectedStation,
      viewMode,
      dragEnabled,
      autoRefresh,
      
      // Computed
      availableKitchens,
      availableStations,
      newKOTs,
      inPrepKOTs,
      readyKOTs,
      inPrepProgress,
      oldestReadyKOT,
      currentKitchen: kitchenStore.currentKitchen,
      averageWaitTime: kitchenStore.averageWaitTime,
      loading: kitchenStore.loading,
      
      // Methods
      formatTime,
      getWorkloadColor,
      onKitchenChange,
      onKOTMove,
      handleStatusChange,
      handleItemProgress,
      refresh
    }
  }
}
</script>

<style scoped>
.kds-dashboard {
  padding: 20px;
  height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
  display: flex;
  flex-direction: column;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dashboard-title {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(45deg, #64b5f6, #2196f3);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.kitchen-info {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.header-controls {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.control-select {
  min-width: 180px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.kot-board {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
  flex: 1;
  min-height: 0;
}

.kot-column {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
}

.new-column {
  border-top: 4px solid #2196f3;
}

.preparation-column {
  border-top: 4px solid #ff9800;
}

.ready-column {
  border-top: 4px solid #4caf50;
}

.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.column-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.column-title h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.column-stats {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.count-badge {
  font-size: 0.9rem;
  padding: 4px 12px;
  border-radius: 12px;
}

.ready-time {
  font-size: 0.75rem;
  opacity: 0.7;
}

.kot-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding-right: 4px;
}

.kot-list::-webkit-scrollbar {
  width: 6px;
}

.kot-list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.kot-list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.kot-list::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

.quick-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.view-toggle {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 4px;
}

.action-buttons {
  display: flex;
  gap: 16px;
  align-items: center;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .kot-board {
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 1fr 1fr;
  }
  
  .kot-column {
    min-height: 300px;
  }
}

@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
  }
  
  .header-controls {
    width: 100%;
    justify-content: space-between;
  }
  
  .control-select {
    flex: 1;
    min-width: unset;
  }
  
  .quick-actions {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
}

/* Drag and Drop Styles */
.sortable-ghost {
  opacity: 0.5;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.sortable-chosen {
  transform: rotate(2deg);
  transition: transform 0.2s ease;
}

.sortable-drag {
  opacity: 1;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
</style>