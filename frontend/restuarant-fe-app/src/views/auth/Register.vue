<template>
    <div class="register-page">
      <q-card class="register-card">
        <q-card-section>
          <div class="text-h5 text-center q-mb-md">Register Restaurant</div>
          
          <q-form @submit="onSubmit" class="q-gutter-md">
            <div class="text-h6">Restaurant Information</div>
            <q-input v-model="restaurant.name" label="Restaurant Name" outlined required />
            <q-input v-model="restaurant.address" label="Address" outlined required />
            <q-input v-model="restaurant.phone" label="Phone" outlined required />
            <q-input v-model="restaurant.email" label="Email" type="email" outlined required />
            
            <div class="text-h6 q-mt-lg">Admin Account</div>
            <q-input v-model="admin.fullName" label="Full Name" outlined required />
            <q-input v-model="admin.email" label="Email" type="email" outlined required />
            <q-input v-model="admin.password" label="Password" type="password" outlined required />
            <q-input v-model="admin.confirmPassword" label="Confirm Password" type="password" outlined required />
            
            <div>
              <q-btn 
                label="Register" 
                type="submit" 
                color="primary" 
                class="full-width"
                size="lg"
              />
            </div>
          </q-form>
          
          <div class="q-mt-lg text-center">
            <q-btn 
              label="Already have an account? Login" 
              flat 
              color="secondary"
              @click="$router.push('/login')"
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
    name: 'RegisterPage',
    setup() {
      const $q = useQuasar()
      const router = useRouter()
      
      const restaurant = ref({
        name: '',
        address: '',
        phone: '',
        email: ''
      })
      
      const admin = ref({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
      })
  
      const onSubmit = () => {
        $q.notify({
          type: 'positive',
          message: 'Registration functionality will be implemented with backend integration!'
        })
        
        // Temporary: Redirect to login
        setTimeout(() => {
          router.push('/login')
        }, 1000)
      }
  
      return {
        restaurant,
        admin,
        onSubmit
      }
    }
  }
  </script>
  
  <style scoped>
  .register-page {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
  }
  
  .register-card {
    width: 100%;
    max-width: 500px;
  }
  </style>