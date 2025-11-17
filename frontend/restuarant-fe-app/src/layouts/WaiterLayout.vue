<template>
    <div class="waiter-layout">
      <app-header 
        :user="user"
        :restaurant="restaurant"
        :show-menu-toggle="false"
        title="Waiter Dashboard"
        @logout="handleLogout"
      />
      
      <main class="layout-main">
        <router-view />
      </main>
    </div>
  </template>
  
  <script>
  import { computed } from 'vue'
  import { useAuthStore } from '@/stores/auth'
  import AppHeader from '@/components/common/AppHeader.vue'
  
  export default {
    name: 'WaiterLayout',
    components: {
      AppHeader
    },
    setup() {
      const authStore = useAuthStore()
  
      const user = computed(() => authStore.user)
      const restaurant = computed(() => authStore.currentRestaurant)
  
      const handleLogout = () => {
        authStore.logout()
      }
  
      return {
        user,
        restaurant,
        handleLogout
      }
    }
  }
  </script>
  
  <style scoped>
  .waiter-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  
  .layout-main {
    flex: 1;
    padding: 20px;
    background-color: #f5f5f5;
  }
  </style>