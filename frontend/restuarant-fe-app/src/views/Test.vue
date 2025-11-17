<template>
    <div class="test-page">
      <q-card class="test-card">
        <q-card-section>
          <h1>Quasar Components Test</h1>
          
          <!-- Test basic HTML elements -->
          <div class="basic-test">
            <h3>Basic HTML Elements</h3>
            <input type="text" placeholder="Native input" style="padding: 10px; margin: 10px; border: 1px solid #ccc;">
            <button style="padding: 10px 20px; margin: 10px; background: #1976d2; color: white; border: none;">
              Native Button
            </button>
          </div>
  
          <!-- Test Quasar components -->
          <div class="quasar-test">
            <h3>Quasar Components</h3>
            <q-input 
              v-model="testEmail"
              label="Quasar Email Input"
              type="email"
              outlined
              class="q-mb-md"
            />
            <q-input 
              v-model="testPassword"
              label="Quasar Password Input" 
              type="password"
              outlined
              class="q-mb-md"
            />
            <q-btn 
              label="Quasar Button" 
              color="primary" 
              @click="testClick"
            />
          </div>
  
          <!-- Test if CSS is loading -->
          <div class="css-test">
            <h3>CSS Test</h3>
            <div class="test-box" style="width: 100px; height: 100px; background: red; margin: 10px;">
              Red Box
            </div>
            <div class="test-box" style="width: 100px; height: 100px; background: blue; margin: 10px;">
              Blue Box
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </template>
  
  <script>
  import { ref } from 'vue'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'TestPage',
    setup() {
      const $q = useQuasar()
      const testEmail = ref('')
      const testPassword = ref('')
  
      const testClick = () => {
        $q.notify({
          message: 'Quasar is working!',
          color: 'positive'
        })
      }
  
      return {
        testEmail,
        testPassword,
        testClick
      }
    }
  }
  </script>
  
  <style scoped>
  .test-page {
    padding: 20px;
    min-height: 100vh;
    background: #f5f5f5;
  }
  
  .test-card {
    max-width: 600px;
    margin: 0 auto;
  }
  
  .basic-test, .quasar-test, .css-test {
    margin: 20px 0;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
  }
  </style>