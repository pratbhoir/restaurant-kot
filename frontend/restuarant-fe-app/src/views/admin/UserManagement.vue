<template>
    <div class="user-management">
      <div class="page-header">
        <h1>User Management</h1>
        <q-btn 
          label="Add User" 
          color="primary" 
          @click="showUserDialog = true"
        />
      </div>
  
      <div class="users-table">
        <q-table
          :rows="users"
          :columns="columns"
          row-key="id"
          :loading="loading"
        >
          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <q-btn icon="edit" size="sm" flat @click="editUser(props.row)" />
              <q-btn icon="delete" size="sm" flat color="negative" @click="deleteUser(props.row.id)" />
            </q-td>
          </template>
  
          <template v-slot:body-cell-status="props">
            <q-td :props="props">
              <q-badge :color="props.row.isActive ? 'positive' : 'grey'">
                {{ props.row.isActive ? 'Active' : 'Inactive' }}
              </q-badge>
            </q-td>
          </template>
        </q-table>
      </div>
  
      <!-- Add User Dialog -->
      <q-dialog v-model="showUserDialog">
        <q-card style="min-width: 500px;">
          <q-card-section>
            <div class="text-h6">Add User</div>
          </q-card-section>
  
          <q-card-section class="q-pt-none">
            <q-form @submit="saveUser" class="q-gutter-md">
              <q-input
                v-model="newUser.name"
                label="Full Name"
                required
                outlined
              />
              <q-input
                v-model="newUser.email"
                label="Email"
                type="email"
                required
                outlined
              />
              <q-input
                v-model="newUser.password"
                label="Password"
                type="password"
                required
                outlined
              />
              <q-select
                v-model="newUser.role"
                :options="roles"
                label="Role"
                required
                outlined
              />
              <q-toggle
                v-model="newUser.isActive"
                label="Active"
              />
            </q-form>
          </q-card-section>
  
          <q-card-actions align="right">
            <q-btn label="Cancel" flat v-close-popup />
            <q-btn label="Save" color="primary" @click="saveUser" />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </div>
  </template>
  
  <script>
  import { ref } from 'vue'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'UserManagement',
    setup() {
      const $q = useQuasar()
      
      const showUserDialog = ref(false)
      const loading = ref(false)
  
      // Mock data
      const users = ref([
        { id: 1, name: 'John Doe', email: 'john@restaurant.com', role: 'WAITER', isActive: true },
        { id: 2, name: 'Jane Smith', email: 'jane@restaurant.com', role: 'CHEF', isActive: true },
        { id: 3, name: 'Mike Johnson', email: 'mike@restaurant.com', role: 'KITCHEN_STAFF', isActive: true },
        { id: 4, name: 'Sarah Wilson', email: 'sarah@restaurant.com', role: 'WAITER', isActive: false }
      ])
  
      const roles = ref(['ADMIN', 'WAITER', 'CHEF', 'KITCHEN_STAFF'])
  
      const newUser = ref({
        name: '',
        email: '',
        password: '',
        role: 'WAITER',
        isActive: true
      })
  
      const columns = [
        { name: 'name', label: 'Name', field: 'name', align: 'left', sortable: true },
        { name: 'email', label: 'Email', field: 'email', align: 'left', sortable: true },
        { name: 'role', label: 'Role', field: 'role', align: 'left', sortable: true },
        { name: 'status', label: 'Status', field: 'isActive', align: 'center' },
        { name: 'actions', label: 'Actions', field: 'actions', align: 'center' }
      ]
  
      const saveUser = () => {
        // Add the new user
        const newId = Math.max(...users.value.map(user => user.id)) + 1
        users.value.push({
          ...newUser.value,
          id: newId
        })
        
        $q.notify({
          type: 'positive',
          message: 'User added successfully'
        })
        
        showUserDialog.value = false
        resetNewUser()
      }
  
      const editUser = (user) => {
        $q.notify({
          message: `Editing ${user.name}`,
          type: 'info'
        })
      }
  
      const deleteUser = (userId) => {
        $q.dialog({
          title: 'Confirm Delete',
          message: 'Are you sure you want to delete this user?',
          cancel: true,
          persistent: true
        }).onOk(() => {
          const index = users.value.findIndex(user => user.id === userId)
          if (index > -1) {
            users.value.splice(index, 1)
            $q.notify({
              type: 'positive',
              message: 'User deleted'
            })
          }
        })
      }
  
      const resetNewUser = () => {
        newUser.value = {
          name: '',
          email: '',
          password: '',
          role: 'WAITER',
          isActive: true
        }
      }
  
      return {
        showUserDialog,
        loading,
        users,
        roles,
        newUser,
        columns,
        saveUser,
        editUser,
        deleteUser
      }
    }
  }
  </script>
  
  <style scoped>
  .user-management {
    padding: 20px;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
  }
  
  .page-header h1 {
    margin: 0;
    color: #1976d2;
  }
  
  .users-table {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }
  </style>