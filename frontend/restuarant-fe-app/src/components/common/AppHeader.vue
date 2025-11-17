<template>
    <header class="app-header">
      <div class="header-left">
        <q-btn
          v-if="showMenuToggle"
          icon="menu"
          flat
          dense
          @click="$emit('toggle-sidebar')"
        />
        <div class="app-title">
          {{ title }}
        </div>
      </div>
      
      <div class="header-center" v-if="$slots.center">
        <slot name="center" />
      </div>
  
      <div class="header-right">
        <div class="user-info" v-if="user">
          <span class="user-name">{{ user.name }}</span>
          <span class="user-role">{{ user.role }}</span>
        </div>
        <q-btn
          icon="logout"
          label="Logout"
          flat
          dense
          @click="$emit('logout')"
        />
      </div>
    </header>
  </template>
  
  <script>
  export default {
    name: 'AppHeader',
    props: {
      title: {
        type: String,
        default: 'KOT System'
      },
      user: {
        type: Object,
        default: null
      },
      showMenuToggle: {
        type: Boolean,
        default: false
      }
    },
    emits: ['toggle-sidebar', 'logout']
  }
  </script>
  
  <style scoped>
  .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    height: 64px;
    background: white;
    border-bottom: 1px solid #e0e0e0;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  
  .app-title {
    font-size: 20px;
    font-weight: 600;
    color: #1976d2;
  }
  
  .header-center {
    flex: 1;
    display: flex;
    justify-content: center;
  }
  
  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  
  .user-info {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
  }
  
  .user-name {
    font-weight: 500;
    font-size: 14px;
  }
  
  .user-role {
    font-size: 12px;
    color: #666;
    text-transform: capitalize;
  }
  </style>