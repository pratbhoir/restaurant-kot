<template>
  <div class="login-page">
    <div class="login-container">
      
      <!-- Main Login Form -->
      <q-card class="login-card">
        <q-card-section>
          <div class="text-h5 text-center q-mb-md">🍽️ KOT System</div>
          <div class="text-subtitle1 text-center q-mb-lg">Multi-tenant Restaurant Management</div>
          
          <q-form @submit="onSubmit" class="q-gutter-md">
            <q-input
              v-model="email"
              label="Email"
              type="email"
              required
              outlined
            />
            <q-input
              v-model="password"
              label="Password"
              type="password"
              required
              outlined
            />
            <div>
              <q-btn 
                label="Login" 
                type="submit" 
                color="primary" 
                class="full-width"
                size="lg"
              />
            </div>
          </q-form>
        </q-card-section>
      </q-card>

    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'LoginPage',
  setup() {
    const $q = useQuasar()
    const router = useRouter()
    const authStore = useAuthStore()
    
    const email = ref('demo@restaurant.com')
    const password = ref('password')
    const testInput = ref('')

    const testQuasar = () => {
      console.log('Quasar button clicked!')
      $q.notify({
        message: 'Quasar is working!',
        color: 'positive',
        position: 'top'
      })
    }

    const onSubmit = async () => {
      console.log('Login form submitted')
      
      try {
        await authStore.login({
          email: email.value,
          password: password.value
        })

        $q.notify({
          type: 'positive',
          message: 'Login successful!'
        })
        
        setTimeout(() => {
          router.push('/waiter/dashboard')
        }, 1000)
        
      } catch (error) {
        $q.notify({
          type: 'negative',
          message: error.message || 'Login failed. Please try again.'
        })
      }
    }

    return {
      email,
      password,
      testInput,
      testQuasar,
      onSubmit
    }
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-container {
  width: 100%;
  max-width: 400px;
}

.login-card {
  width: 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}
</style>