<template>
    <footer class="app-footer">
      <div class="footer-content">
        <span>&copy; 2024 KOT System. All rights reserved.</span>
        <span class="app-version">v{{ version }}</span>
      </div>
    </footer>
  </template>
  
  <script>
  export default {
    name: 'AppFooter',
    data() {
      return {
        version: '1.0.0'
      }
    }
  }
  </script>
  
  <style scoped>
  .app-footer {
    background: #f5f5f5;
    border-top: 1px solid #e0e0e0;
    padding: 16px 20px;
  }
  
  .footer-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    font-size: 14px;
    color: #666;
  }
  
  .app-version {
    font-size: 12px;
    color: #999;
  }
  </style>