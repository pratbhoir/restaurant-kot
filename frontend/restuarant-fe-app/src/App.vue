<template>
  <div id="app">
    <router-view />
    <notification-center />
    <loading-spinner :loading="globalLoading" message="Loading..." />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useUIStore } from '@/stores/ui'
import NotificationCenter from '@/components/common/NotificationCenter.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'

export default {
  name: 'App',
  components: {
    NotificationCenter,
    LoadingSpinner
  },
  setup() {
    const uiStore = useUIStore()
    
    const globalLoading = computed(() => uiStore.globalLoading)
    
    return {
      globalLoading
    }
  }
}
</script>

<style>
#app {
  min-height: 100vh;
  background-color: #f5f5f5;
}
</style>