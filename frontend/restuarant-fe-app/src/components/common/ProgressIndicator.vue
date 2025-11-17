<template>
    <div class="progress-indicator">
      <div class="progress-header">
        <span class="progress-label">{{ label }}</span>
        <span class="progress-value">{{ value }}%</span>
      </div>
      <q-linear-progress 
        :value="value / 100" 
        :color="color" 
        class="progress-bar"
      />
      <div class="progress-time" v-if="timeRemaining">
        {{ timeRemaining }} remaining
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'ProgressIndicator',
    props: {
      value: {
        type: Number,
        default: 0
      },
      label: {
        type: String,
        default: 'Progress'
      },
      color: {
        type: String,
        default: 'primary'
      },
      timeRemaining: {
        type: String,
        default: ''
      }
    }
  }
  </script>
  
  <style scoped>
  .progress-indicator {
    width: 100%;
  }
  
  .progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
  }
  
  .progress-label {
    font-size: 14px;
    font-weight: 500;
  }
  
  .progress-value {
    font-size: 12px;
    color: #666;
  }
  
  .progress-bar {
    height: 6px;
    border-radius: 3px;
  }
  
  .progress-time {
    font-size: 11px;
    color: #999;
    margin-top: 2px;
    text-align: right;
  }
  </style>