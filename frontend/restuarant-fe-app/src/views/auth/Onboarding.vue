<template>
    <div class="onboarding-page">
      <q-card class="onboarding-card">
        <q-card-section>
          <div class="text-h5 text-center q-mb-md">Complete Your Setup</div>
          <div class="text-center q-mb-lg">Let's set up your restaurant</div>
          
          <q-stepper v-model="step" vertical>
            <q-step name="kitchen" title="Kitchen Setup" icon="kitchen">
              <div class="q-gutter-md">
                <q-input v-model="kitchen.name" label="Kitchen Name" outlined />
                <q-btn label="Add Kitchen" color="primary" />
              </div>
            </q-step>
            
            <q-step name="tables" title="Table Setup" icon="table_restaurant">
              <div class="q-gutter-md">
                <q-input v-model="tableCount" label="Number of Tables" type="number" outlined />
              </div>
            </q-step>
            
            <q-step name="menu" title="Menu Setup" icon="restaurant_menu">
              <div class="text-center">
                <p>You can set up your menu later in the admin panel.</p>
              </div>
            </q-step>
          </q-stepper>
          
          <div class="q-mt-lg text-center">
            <q-btn 
              label="Complete Setup" 
              color="primary"
              @click="completeSetup"
            />
          </div>
        </q-card-section>
      </q-card>
    </div>
  </template>
  
  <script>
  import { ref } from 'vue'
  import { useQuasar } from 'quasar'
  import { useRouter } from 'vue-router'
  
  export default {
    name: 'OnboardingPage',
    setup() {
      const $q = useQuasar()
      const router = useRouter()
      
      const step = ref('kitchen')
      const kitchen = ref({ name: '' })
      const tableCount = ref(10)
  
      const completeSetup = () => {
        $q.notify({
          type: 'positive',
          message: 'Setup completed!'
        })
        
        router.push('/admin/dashboard')
      }
  
      return {
        step,
        kitchen,
        tableCount,
        completeSetup
      }
    }
  }
  </script>
  
  <style scoped>
  .onboarding-page {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    background: #f5f5f5;
  }
  
  .onboarding-card {
    width: 100%;
    max-width: 600px;
  }
  </style>