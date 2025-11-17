<template>
    <div class="station-management">
      <div class="page-header">
        <h1>Station Management</h1>
        <q-btn 
          label="Add Station" 
          color="primary" 
          @click="showStationDialog = true"
        />
      </div>
  
      <div class="stations-grid">
        <div 
          v-for="station in stations" 
          :key="station.id"
          class="station-card"
        >
          <div class="station-header">
            <div class="station-name">{{ station.name }}</div>
            <q-badge :color="station.isActive ? 'positive' : 'grey'">
              {{ station.isActive ? 'Active' : 'Inactive' }}
            </q-badge>
          </div>
  
          <div class="station-details">
            <div class="detail">
              <q-icon name="people" />
              Capacity: {{ station.capacity }}
            </div>
            <div class="detail">
              <q-icon name="schedule" />
              Buffer: {{ station.prepTimeBuffer }}min
            </div>
            <div class="detail">
              <q-icon name="kitchen" />
              {{ station.kitchen }}
            </div>
            <div class="detail">
              <q-icon name="cached" />
              {{ station.isParallel ? 'Parallel' : 'Sequential' }}
            </div>
          </div>
  
          <div class="station-load">
            <div class="load-header">
              <span>Current Load</span>
              <span>{{ station.currentLoad }}/{{ station.capacity }}</span>
            </div>
            <q-linear-progress 
              :value="station.currentLoad / station.capacity" 
              :color="getLoadColor(station.currentLoad / station.capacity)"
              size="10px"
            />
            <div class="load-percentage">
              {{ Math.round((station.currentLoad / station.capacity) * 100) }}%
            </div>
          </div>
  
          <div class="station-actions">
            <q-btn icon="edit" flat @click="editStation(station)" />
            <q-btn icon="delete" flat color="negative" @click="deleteStation(station.id)" />
            <q-btn icon="assignment" flat @click="manageAssignments(station)" />
          </div>
        </div>
      </div>
  
      <!-- Add Station Dialog -->
      <q-dialog v-model="showStationDialog">
        <q-card style="min-width: 500px;">
          <q-card-section>
            <div class="text-h6">Add Station</div>
          </q-card-section>
  
          <q-card-section class="q-pt-none">
            <q-form @submit="saveStation" class="q-gutter-md">
              <q-input
                v-model="newStation.name"
                label="Station Name"
                required
                outlined
              />
              <q-select
                v-model="newStation.kitchen"
                :options="kitchens"
                label="Kitchen"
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
              <q-input
                v-model="newStation.prepTimeBuffer"
                label="Preparation Time Buffer (minutes)"
                type="number"
                min="0"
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
            <q-btn label="Save" color="primary" @click="saveStation" />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </div>
  </template>
  
  <script>
  import { ref } from 'vue'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'StationManagement',
    setup() {
      const $q = useQuasar()
      
      const showStationDialog = ref(false)
  
      // Mock data
      const stations = ref([
        { id: 1, name: 'Grill Station', kitchen: 'Main Kitchen', capacity: 2, currentLoad: 1, prepTimeBuffer: 5, isParallel: true, isActive: true },
        { id: 2, name: 'Fry Station', kitchen: 'Main Kitchen', capacity: 1, currentLoad: 0, prepTimeBuffer: 3, isParallel: false, isActive: true },
        { id: 3, name: 'Cold Station', kitchen: 'Cold Kitchen', capacity: 3, currentLoad: 2, prepTimeBuffer: 2, isParallel: true, isActive: true },
        { id: 4, name: 'Pizza Oven', kitchen: 'Main Kitchen', capacity: 1, currentLoad: 1, prepTimeBuffer: 8, isParallel: false, isActive: true },
        { id: 5, name: 'Bar Station', kitchen: 'Bar', capacity: 2, currentLoad: 1, prepTimeBuffer: 2, isParallel: true, isActive: true }
      ])
  
      const kitchens = ref(['Main Kitchen', 'Cold Kitchen', 'Bar', 'Pastry', 'Dessert'])
  
      const newStation = ref({
        name: '',
        kitchen: '',
        capacity: 1,
        currentLoad: 0,
        prepTimeBuffer: 5,
        isParallel: true,
        isActive: true
      })
  
      const getLoadColor = (loadPercentage) => {
        if (loadPercentage < 0.5) return 'positive'
        if (loadPercentage < 0.8) return 'warning'
        return 'negative'
      }
  
      const saveStation = () => {
        // Add the new station
        const newId = Math.max(...stations.value.map(station => station.id)) + 1
        stations.value.push({
          ...newStation.value,
          id: newId
        })
        
        $q.notify({
          type: 'positive',
          message: 'Station added successfully'
        })
        
        showStationDialog.value = false
        resetNewStation()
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
          const index = stations.value.findIndex(station => station.id === stationId)
          if (index > -1) {
            stations.value.splice(index, 1)
            $q.notify({
              type: 'positive',
              message: 'Station deleted'
            })
          }
        })
      }
  
      const manageAssignments = (station) => {
        $q.notify({
          message: `Managing assignments for ${station.name}`,
          type: 'info'
        })
      }
  
      const resetNewStation = () => {
        newStation.value = {
          name: '',
          kitchen: '',
          capacity: 1,
          currentLoad: 0,
          prepTimeBuffer: 5,
          isParallel: true,
          isActive: true
        }
      }
  
      return {
        showStationDialog,
        stations,
        kitchens,
        newStation,
        getLoadColor,
        saveStation,
        editStation,
        deleteStation,
        manageAssignments
      }
    }
  }
  </script>
  
  <style scoped>
  .station-management {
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
  
  .stations-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;
  }
  
  .station-card {
    background: white;
    border-radius: 8px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.2s ease;
  }
  
  .station-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
  
  .station-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
  }
  
  .station-name {
    font-size: 1.2rem;
    font-weight: bold;
    color: #333;
  }
  
  .station-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 15px;
  }
  
  .detail {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.9rem;
    color: #666;
  }
  
  .station-load {
    margin-bottom: 15px;
  }
  
  .load-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 5px;
    font-size: 0.9rem;
  }
  
  .load-percentage {
    text-align: right;
    font-size: 0.8rem;
    color: #666;
    margin-top: 2px;
  }
  
  .station-actions {
    display: flex;
    justify-content: flex-end;
    gap: 5px;
  }
  </style>