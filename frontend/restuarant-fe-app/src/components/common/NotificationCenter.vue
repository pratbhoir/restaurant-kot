<template>
    <div class="notification-center">
      <transition-group name="notification-slide">
        <div
          v-for="notification in notifications"
          :key="notification.id"
          :class="['notification', `type-${notification.type}`]"
        >
          <div class="notification-content">
            <div class="notification-icon">
              <q-icon :name="getNotificationIcon(notification.type)" />
            </div>
            <div class="notification-text">
              <div class="notification-title">{{ notification.title }}</div>
              <div class="notification-message">{{ notification.message }}</div>
            </div>
            <q-btn
              icon="close"
              size="sm"
              flat
              dense
              @click="removeNotification(notification.id)"
              class="notification-close"
            />
          </div>
        </div>
      </transition-group>
    </div>
  </template>
  
  <script>
  import { computed } from 'vue'
  import { useUIStore } from '@/stores/ui'
  
  export default {
    name: 'NotificationCenter',
    setup() {
      const uiStore = useUIStore()
  
      const notifications = computed(() => uiStore.notifications)
  
      const getNotificationIcon = (type) => {
        const icons = {
          success: 'check_circle',
          error: 'error',
          warning: 'warning',
          info: 'info'
        }
        return icons[type] || 'notifications'
      }
  
      const removeNotification = (id) => {
        uiStore.removeNotification(id)
      }
  
      return {
        notifications,
        getNotificationIcon,
        removeNotification
      }
    }
  }
  </script>
  
  <style scoped>
  .notification-center {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    max-width: 400px;
  }
  
  .notification {
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    margin-bottom: 10px;
    border-left: 4px solid #ccc;
  }
  
  .notification.type-success {
    border-left-color: #4caf50;
  }
  
  .notification.type-error {
    border-left-color: #f44336;
  }
  
  .notification.type-warning {
    border-left-color: #ff9800;
  }
  
  .notification.type-info {
    border-left-color: #2196f3;
  }
  
  .notification-content {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    gap: 12px;
  }
  
  .notification-icon {
    font-size: 20px;
  }
  
  .notification.type-success .notification-icon {
    color: #4caf50;
  }
  
  .notification.type-error .notification-icon {
    color: #f44336;
  }
  
  .notification.type-warning .notification-icon {
    color: #ff9800;
  }
  
  .notification.type-info .notification-icon {
    color: #2196f3;
  }
  
  .notification-text {
    flex: 1;
    min-width: 0;
  }
  
  .notification-title {
    font-weight: 600;
    font-size: 14px;
    margin-bottom: 2px;
  }
  
  .notification-message {
    font-size: 13px;
    color: #666;
    line-height: 1.4;
  }
  
  .notification-close {
    color: #999;
  }
  
  /* Transition animations */
  .notification-slide-enter-active,
  .notification-slide-leave-active {
    transition: all 0.3s ease;
  }
  
  .notification-slide-enter-from {
    opacity: 0;
    transform: translateX(100%);
  }
  
  .notification-slide-leave-to {
    opacity: 0;
    transform: translateX(100%);
  }
  </style>