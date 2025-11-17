<template>
    <q-badge
      :class="['status-badge', `status-${status.toLowerCase()}`]"
      :label="displayText"
    />
  </template>
  
  <script>
  export default {
    name: 'StatusBadge',
    props: {
      status: {
        type: String,
        required: true
      },
      displayText: {
        type: String,
        default: null
      }
    },
    computed: {
      computedDisplayText() {
        return this.displayText || this.status
      }
    }
  }
  </script>
  
  <style scoped>
  .status-badge {
    text-transform: uppercase;
    font-weight: 500;
    font-size: 11px;
    padding: 4px 8px;
  }
  
  .status-new {
    background: #2196f3;
    color: white;
  }
  
  .status-pending {
    background: #ff9800;
    color: white;
  }
  
  .status-in_preparation {
    background: #9c27b0;
    color: white;
  }
  
  .status-ready {
    background: #4caf50;
    color: white;
  }
  
  .status-completed {
    background: #607d8b;
    color: white;
  }
  
  .status-cancelled {
    background: #f44336;
    color: white;
  }
  </style>