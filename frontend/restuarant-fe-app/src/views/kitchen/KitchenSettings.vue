<template>
    <div class="kitchen-settings">
      <div class="page-header">
        <h1>Kitchen Settings</h1>
        <q-btn 
          label="Save Settings" 
          color="primary" 
          @click="saveSettings"
        />
      </div>
  
      <div class="settings-content">
        <!-- General Settings -->
        <q-card class="settings-section">
          <q-card-section>
            <div class="section-header">
              <h2>General Settings</h2>
            </div>
            
            <div class="settings-grid">
              <div class="setting-item">
                <label>Kitchen Name</label>
                <q-input 
                  v-model="settings.kitchenName" 
                  outlined 
                  placeholder="Main Kitchen"
                />
              </div>
              
              <div class="setting-item">
                <label>Auto-Refresh Interval (seconds)</label>
                <q-input 
                  v-model="settings.autoRefreshInterval" 
                  type="number" 
                  min="5" 
                  max="300"
                  outlined
                />
              </div>
              
              <div class="setting-item">
                <label>Default Preparation Time (minutes)</label>
                <q-input 
                  v-model="settings.defaultPrepTime" 
                  type="number" 
                  min="1" 
                  max="60"
                  outlined
                />
              </div>
            </div>
          </q-card-section>
        </q-card>
  
        <!-- Display Settings -->
        <q-card class="settings-section">
          <q-card-section>
            <div class="section-header">
              <h2>Display Settings</h2>
            </div>
            
            <div class="settings-grid">
              <div class="setting-item">
                <q-toggle
                  v-model="settings.showTimers"
                  label="Show Preparation Timers"
                />
              </div>
              
              <div class="setting-item">
                <q-toggle
                  v-model="settings.autoPlaySounds"
                  label="Play Sound for New Orders"
                />
              </div>
              
              <div class="setting-item">
                <q-toggle
                  v-model="settings.showStationLoad"
                  label="Show Station Load Indicators"
                />
              </div>
              
              <div class="setting-item">
                <q-toggle
                  v-model="settings.colorCodePriority"
                  label="Color Code by Priority"
                />
              </div>
            </div>
          </q-card-section>
        </q-card>
  
        <!-- Notification Settings -->
        <q-card class="settings-section">
          <q-card-section>
            <div class="section-header">
              <h2>Notification Settings</h2>
            </div>
            
            <div class="settings-grid">
              <div class="setting-item">
                <q-toggle
                  v-model="settings.notifyNewOrders"
                  label="Notify on New Orders"
                />
              </div>
              
              <div class="setting-item">
                <q-toggle
                  v-model="settings.notifyHighPriority"
                  label="Notify High Priority Orders"
                />
              </div>
              
              <div class="setting-item">
                <q-toggle
                  v-model="settings.notifyDelayedOrders"
                  label="Notify Delayed Orders"
                />
              </div>
              
              <div class="setting-item">
                <label>Delay Notification Threshold (minutes)</label>
                <q-input 
                  v-model="settings.delayThreshold" 
                  type="number" 
                  min="5" 
                  max="60"
                  outlined
                />
              </div>
            </div>
          </q-card-section>
        </q-card>
  
        <!-- Station Settings -->
        <q-card class="settings-section">
          <q-card-section>
            <div class="section-header">
              <h2>Station Settings</h2>
              <q-btn 
                label="Add Station" 
                color="secondary" 
                size="sm"
                @click="showAddStation = true"
              />
            </div>
            
            <div class="stations-list">
              <div 
                v-for="station in settings.stations" 
                :key="station.id"
                class="station-item"
              >
                <div class="station-info">
                  <div class="station-name">{{ station.name }}</div>
                  <div class="station-details">
                    Capacity: {{ station.capacity }} • 
                    {{ station.isParallel ? 'Parallel' : 'Sequential' }} •
                    {{ station.isActive ? 'Active' : 'Inactive' }}
                  </div>
                </div>
                <div class="station-actions">
                  <q-btn icon="edit" size="sm" flat @click="editStation(station)" />
                  <q-btn 
                    icon="delete" 
                    size="sm" 
                    flat 
                    color="negative" 
                    @click="deleteStation(station.id)"
                  />
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
  
      <!-- Add Station Dialog -->
      <q-dialog v-model="showAddStation">
        <q-card style="min-width: 500px;">
          <q-card-section>
            <div class="text-h6">Add Station</div>
          </q-card-section>
  
          <q-card-section class="q-pt-none">
            <q-form class="q-gutter-md">
              <q-input
                v-model="newStation.name"
                label="Station Name"
                required
                outlined
              />
              <q-input
                v-model="newStation.capacity"
                label="Capacity"
                type="number"
                min="1"
                required
                outlined
              />
              <q-toggle
                v-model="newStation.isParallel"
                label="Parallel Processing"
              />
              <q-toggle
                v-model="newStation.isActive"
                label="Active"
              />
            </q-form>
          </q-card-section>
  
          <q-card-actions align="right">
            <q-btn label="Cancel" flat v-close-popup />
            <q-btn label="Add" color="primary" @click="addStation" />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from 'vue'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'KitchenSettings',
    setup() {
      const $q = useQuasar()
      
      const showAddStation = ref(false)
      
      // Mock settings data
      const settings = ref({
        kitchenName: 'Main Kitchen',
        autoRefreshInterval: 30,
        defaultPrepTime: 15,
        showTimers: true,
        autoPlaySounds: true,
        showStationLoad: true,
        colorCodePriority: true,
        notifyNewOrders: true,
        notifyHighPriority: true,
        notifyDelayedOrders: true,
        delayThreshold: 15,
        stations: [
          { id: 1, name: 'Grill Station', capacity: 2, isParallel: true, isActive: true },
          { id: 2, name: 'Fry Station', capacity: 1, isParallel: false, isActive: true },
          { id: 3, name: 'Cold Station', capacity: 3, isParallel: true, isActive: true }
        ]
      })
  
      const newStation = ref({
        name: '',
        capacity: 1,
        isParallel: true,
        isActive: true
      })
  
      onMounted(() => {
        // Load settings from localStorage or API in real app
        const savedSettings = localStorage.getItem('kitchenSettings')
        if (savedSettings) {
          settings.value = { ...settings.value, ...JSON.parse(savedSettings) }
        }
      })
  
      const saveSettings = () => {
        // Save settings to localStorage or API in real app
        localStorage.setItem('kitchenSettings', JSON.stringify(settings.value))
        $q.notify({
          type: 'positive',
          message: 'Settings saved successfully'
        })
      }
  
      const addStation = () => {
        const newId = Math.max(...settings.value.stations.map(s => s.id)) + 1
        settings.value.stations.push({
          ...newStation.value,
          id: newId
        })
        showAddStation.value = false
        resetNewStation()
        $q.notify({
          type: 'positive',
          message: 'Station added successfully'
        })
      }
  
      const editStation = (station) => {
        $q.notify({
          message: `Editing ${station.name}`,
          type: 'info'
        })
      }
  
      const deleteStation = (stationId) => {
        $q.dialog({
          title: 'Confirm Delete',
          message: 'Are you sure you want to delete this station?',
          cancel: true,
          persistent: true
        }).onOk(() => {
          const index = settings.value.stations.findIndex(s => s.id === stationId)
          if (index > -1) {
            settings.value.stations.splice(index, 1)
            $q.notify({
              type: 'positive',
              message: 'Station deleted'
            })
          }
        })
      }
  
      const resetNewStation = () => {
        newStation.value = {
          name: '',
          capacity: 1,
          isParallel: true,
          isActive: true
        }
      }
  
      return {
        settings,
        showAddStation,
        newStation,
        saveSettings,
        addStation,
        editStation,
        deleteStation
      }
    }
  }
  </script>
  
  <style scoped>
  .kitchen-settings {
    padding: 20px;
    max-width: 1000px;
    margin: 0 auto;
    background: #1a1a1a;
    color: white;
    min-height: 100vh;
  }
  
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
  }
  
  .page-header h1 {
    margin: 0;
    color: white;
  }
  
  .settings-content {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .settings-section {
    background: #2d2d2d;
    color: white;
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  
  .section-header h2 {
    margin: 0;
    color: white;
    font-size: 1.3rem;
  }
  
  .settings-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
  }
  
  .setting-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  
  .setting-item label {
    font-weight: 500;
    color: #ccc;
  }
  
  .stations-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .station-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    background: #3d3d3d;
    border-radius: 6px;
    border-left: 4px solid #2196f3;
  }
  
  .station-info {
    flex: 1;
  }
  
  .station-name {
    font-weight: bold;
    margin-bottom: 5px;
  }
  
  .station-details {
    font-size: 0.9rem;
    color: #ccc;
  }
  
  .station-actions {
    display: flex;
    gap: 5px;
  }
  </style>