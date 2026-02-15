<template>
  <div 
    class="kot-card" 
    :class="[kot.priority?.toLowerCase(), `status-${kot.status?.toLowerCase()}`]"
    :data-kot-id="kot.id"
  >
    <!-- KOT Header -->
    <div class="kot-header">
      <div class="kot-meta">
        <div class="kot-number">
          <strong>KOT #{{ kot.kotNumber || kot.id }}</strong>
          <q-badge :color="getPriorityColor(kot.priority)" class="priority-badge">
            {{ kot.priority || 'NORMAL' }}
          </q-badge>
        </div>
        <div class="table-info">
          <q-icon name="table_restaurant" size="16px" />
          Table {{ kot.tableNumber }}
          <span class="guests" v-if="kot.guestsCount">• {{ kot.guestsCount }} guests</span>
        </div>
      </div>
      <div class="kot-timing">
        <div class="created-time">{{ formatTime(kot.createdAt) }}</div>
        <div class="eta" v-if="kot.estimatedCompletionTime">
          ETA: {{ formatTime(kot.estimatedCompletionTime) }}
        </div>
      </div>
    </div>

    <!-- Progress Bar -->
    <div class="progress-section" v-if="kot.status === 'IN_PREPARATION'">
      <div class="progress-info">
        <span>Preparation Progress</span>
        <span>{{ kot.progress || 0 }}%</span>
      </div>
      <q-linear-progress 
        :value="(kot.progress || 0) / 100" 
        :color="getProgressColor(kot.progress)" 
        size="8px"
        class="progress-bar"
      />
    </div>

    <!-- Station Assignment -->
    <div class="station-assignment" v-if="showStationInfo">
      <q-chip 
        v-for="station in assignedStations" 
        :key="station.id"
        size="sm"
        :color="station.id === currentStation ? 'primary' : 'grey'"
        text-color="white"
      >
        <q-avatar>
          <q-icon :name="getStationIcon(station.type)" />
        </q-avatar>
        {{ station.name }}
      </q-chip>
    </div>

    <!-- KOT Items -->
    <div class="kot-items">
      <div 
        v-for="item in filteredItems" 
        :key="item.id" 
        class="kot-item"
        :class="item.status"
      >
        <div class="item-main">
          <div class="item-quantity">{{ item.quantity }}x</div>
          <div class="item-details">
            <div class="item-name">{{ item.name }}</div>
            <div class="item-modifiers" v-if="item.modifiers && item.modifiers.length">
              <q-badge 
                v-for="modifier in item.modifiers" 
                :key="modifier.id"
                color="secondary"
                size="sm"
                class="modifier-badge"
              >
                {{ modifier.name }}
              </q-badge>
            </div>
          </div>
          <div class="item-status">
            <q-badge :color="getItemStatusColor(item.status)">
              {{ item.status || 'PENDING' }}
            </q-badge>
          </div>
        </div>
        
        <!-- Item Progress (for in-preparation items) -->
        <div class="item-progress" v-if="item.status === 'IN_PREPARATION'">
          <q-linear-progress 
            :value="(item.progress || 0) / 100" 
            size="4px"
            color="orange"
          />
          <div class="progress-actions">
            <q-btn 
              icon="play_arrow" 
              size="xs" 
              dense 
              @click="updateItemProgress(item.id, 25)"
            />
            <q-btn 
              icon="fast_forward" 
              size="xs" 
              dense 
              @click="updateItemProgress(item.id, 50)"
            />
            <q-btn 
              icon="done" 
              size="xs" 
              dense 
              @click="updateItemProgress(item.id, 100)"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="kot-actions">
      <q-btn 
        v-if="kot.status === 'NEW'" 
        label="Start Preparation" 
        color="primary" 
        icon="play_arrow"
        @click="emitStatusChange('IN_PREPARATION')"
        class="action-btn"
      />
      <q-btn 
        v-else-if="kot.status === 'IN_PREPARATION'" 
        label="Mark Ready" 
        color="positive" 
        icon="check"
        @click="emitStatusChange('READY')"
        class="action-btn"
      />
      <q-btn 
        v-else 
        label="Mark Served" 
        color="green" 
        icon="local_cafe"
        @click="emitStatusChange('COMPLETED')"
        class="action-btn"
      />
      
      <q-btn 
        icon="more_vert" 
        flat 
        round 
        dense
      >
        <q-menu>
          <q-list>
            <q-item clickable @click="changePriority('HIGH')">
              <q-item-section avatar>
                <q-icon name="flag" color="red" />
              </q-item-section>
              <q-item-section>Set High Priority</q-item-section>
            </q-item>
            <q-item clickable @click="changePriority('NORMAL')">
              <q-item-section avatar>
                <q-icon name="flag" color="orange" />
              </q-item-section>
              <q-item-section>Set Normal Priority</q-item-section>
            </q-item>
            <q-item clickable @click="splitKOT">
              <q-item-section avatar>
                <q-icon name="call_split" />
              </q-item-section>
              <q-item-section>Split KOT</q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-btn>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useQuasar } from 'quasar'

export default {
  name: 'KOTCard',
  props: {
    kot: {
      type: Object,
      required: true
    },
    currentStation: {
      type: [String, Number],
      default: null
    }
  },
  emits: ['status-change', 'item-progress'],
  setup(props, { emit }) {
    const $q = useQuasar()

    const showStationInfo = computed(() => !props.currentStation)
    
    const assignedStations = computed(() => {
      // Extract unique stations from items
      const stations = new Map()
      props.kot.items?.forEach(item => {
        if (item.station) {
          stations.set(item.station.id, item.station)
        }
      })
      return Array.from(stations.values())
    })

    const filteredItems = computed(() => {
      if (!props.currentStation) {
        return props.kot.items || []
      }
      return (props.kot.items || []).filter(item => 
        item.stationId === props.currentStation
      )
    })

    const formatTime = (timestamp) => {
      if (!timestamp) return 'N/A'
      return new Date(timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    const getPriorityColor = (priority) => {
      switch (priority?.toUpperCase()) {
        case 'HIGH': return 'red'
        case 'MEDIUM': return 'orange'
        default: return 'blue'
      }
    }

    const getProgressColor = (progress) => {
      if (progress < 30) return 'orange'
      if (progress < 70) return 'primary'
      return 'positive'
    }

    const getItemStatusColor = (status) => {
      switch (status?.toUpperCase()) {
        case 'READY': return 'positive'
        case 'IN_PREPARATION': return 'orange'
        case 'COMPLETED': return 'green'
        default: return 'grey'
      }
    }

    const getStationIcon = (type) => {
      switch (type?.toLowerCase()) {
        case 'grill': return 'outdoor_grill'
        case 'fry': return 'deep_fryer'
        case 'cold': return 'ac_unit'
        case 'bar': return 'local_bar'
        default: return 'countertops'
      }
    }

    const emitStatusChange = (newStatus) => {
      emit('status-change', props.kot.id, newStatus)
    }

    const updateItemProgress = (itemId, progress) => {
      emit('item-progress', itemId, progress)
    }

    const changePriority = (priority) => {
      $q.notify({
        type: 'info',
        message: `Priority changed to ${priority}`,
        icon: 'flag'
      })
    }

    const splitKOT = () => {
      $q.notify({
        type: 'info',
        message: 'Split KOT functionality coming soon',
        icon: 'call_split'
      })
    }

    return {
      showStationInfo,
      assignedStations,
      filteredItems,
      formatTime,
      getPriorityColor,
      getProgressColor,
      getItemStatusColor,
      getStationIcon,
      emitStatusChange,
      updateItemProgress,
      changePriority,
      splitKOT
    }
  }
}
</script>

<style scoped>
.kot-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px;
  border-left: 4px solid #2196f3;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.kot-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  border-color: rgba(255, 255, 255, 0.2);
}

.kot-card.high {
  border-left-color: #f44336;
  background: rgba(244, 67, 54, 0.1);
}

.kot-card.medium {
  border-left-color: #ff9800;
}

.kot-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.kot-meta {
  flex: 1;
}

.kot-number {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.priority-badge {
  font-size: 0.7rem;
}

.table-info {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.9rem;
  opacity: 0.8;
}

.guests {
  font-size: 0.8rem;
}

.kot-timing {
  text-align: right;
  font-size: 0.8rem;
}

.created-time {
  font-weight: 600;
}

.eta {
  opacity: 0.7;
  margin-top: 2px;
}

.progress-section {
  margin-bottom: 12px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  margin-bottom: 4px;
}

.progress-bar {
  border-radius: 4px;
}

.station-assignment {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 12px;
}

.kot-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.kot-item {
  padding: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  border-left: 3px solid #666;
}

.kot-item.READY {
  border-left-color: #4caf50;
  background: rgba(76, 175, 80, 0.1);
}

.kot-item.IN_PREPARATION {
  border-left-color: #ff9800;
  background: rgba(255, 152, 0, 0.1);
}

.item-main {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.item-quantity {
  font-weight: bold;
  min-width: 24px;
}

.item-details {
  flex: 1;
}

.item-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.item-modifiers {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
}

.modifier-badge {
  font-size: 0.6rem;
  padding: 1px 4px;
}

.item-status {
  min-width: 60px;
  text-align: right;
}

.item-progress {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.progress-actions {
  display: flex;
  justify-content: flex-end;
  gap: 4px;
  margin-top: 4px;
}

.kot-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.action-btn {
  flex: 1;
  margin-right: 8px;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .kot-header {
    flex-direction: column;
    gap: 8px;
  }
  
  .kot-timing {
    text-align: left;
    width: 100%;
  }
  
  .kot-actions {
    flex-direction: column;
    gap: 8px;
  }
  
  .action-btn {
    margin-right: 0;
    width: 100%;
  }
}
</style>