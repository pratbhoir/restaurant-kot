<template>
    <div class="admin-layout">
      <app-header 
        :user="user"
        :restaurant="restaurant"
        :show-menu-toggle="true"
        title="Admin Dashboard"
        @logout="handleLogout"
        @toggle-sidebar="toggleSidebar"
      />
      
      <div class="layout-content">
        <aside v-if="sidebarOpen" class="sidebar">
          <q-list>
            <q-item clickable v-ripple to="/admin/dashboard">
              <q-item-section avatar>
                <q-icon name="dashboard" />
              </q-item-section>
              <q-item-section>
                <q-item-label>Dashboard</q-item-label>
              </q-item-section>
            </q-item>
            
            <q-item clickable v-ripple to="/admin/menu">
              <q-item-section avatar>
                <q-icon name="restaurant_menu" />
              </q-item-section>
              <q-item-section>
                <q-item-label>Menu Management</q-item-label>
              </q-item-section>
            </q-item>
            
            <q-item clickable v-ripple to="/admin/stations">
              <q-item-section avatar>
                <q-icon name="kitchen" />
              </q-item-section>
              <q-item-section>
                <q-item-label>Stations</q-item-label>
              </q-item-section>
            </q-item>
            
            <q-item clickable v-ripple to="/admin/users">
              <q-item-section avatar>
                <q-icon name="people" />
              </q-item-section>
              <q-item-section>
                <q-item-label>User Management</q-item-label>
              </q-item-section>
            </q-item>
            
            <q-item clickable v-ripple to="/admin/analytics">
              <q-item-section avatar>
                <q-icon name="analytics" />
              </q-item-section>
              <q-item-section>
                <q-item-label>Analytics</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </aside>
        
        <main class="main-content">
          <router-view />
        </main>
      </div>
    </div>
  </template>
  
  <script>
  import { computed } from 'vue'
  import { useAuthStore } from '@/stores/auth'
  import { useUIStore } from '@/stores/ui'
  import AppHeader from '@/components/common/AppHeader.vue'
  
  export default {
    name: 'AdminLayout',
    components: {
      AppHeader
    },
    setup() {
      const authStore = useAuthStore()
      const uiStore = useUIStore()
  
      const user = computed(() => authStore.user)
      const restaurant = computed(() => authStore.currentRestaurant)
      const sidebarOpen = computed(() => uiStore.sidebarOpen)
  
      const handleLogout = () => {
        authStore.logout()
      }
  
      const toggleSidebar = () => {
        uiStore.toggleSidebar()
      }
  
      return {
        user,
        restaurant,
        sidebarOpen,
        handleLogout,
        toggleSidebar
      }
    }
  }
  </script>
  
  <style scoped>
  .admin-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  .layout-content {
    display: flex;
    flex: 1;
  }
  
  .sidebar {
    width: 250px;
    background: white;
    border-right: 1px solid #e0e0e0;
    padding: 20px 0;
  }
  
  .main-content {
    flex: 1;
    padding: 20px;
    background-color: #f5f5f5;
    overflow-y: auto;
  }
  </style>