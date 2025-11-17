<template>
    <div class="menu-management">
      <div class="page-header">
        <h1>Menu Management</h1>
        <div class="header-actions">
          <q-btn 
            label="Add Category" 
            color="secondary" 
            @click="showCategoryDialog = true"
          />
          <q-btn 
            label="Add Menu Item" 
            color="primary" 
            @click="showItemDialog = true"
          />
        </div>
      </div>
  
      <div class="menu-content">
        <!-- Categories Sidebar -->
        <div class="categories-sidebar">
          <div 
            v-for="category in categories" 
            :key="category.id"
            :class="['category-item', { active: selectedCategory === category.id }]"
            @click="selectCategory(category.id)"
          >
            <div class="category-name">{{ category.name }}</div>
            <div class="item-count">{{ category.itemCount }} items</div>
          </div>
        </div>
  
        <!-- Menu Items -->
        <div class="menu-items-section">
          <div class="items-header">
            <h2>{{ selectedCategoryName }} Items</h2>
            <q-input 
              v-model="searchQuery"
              placeholder="Search menu items..."
              outlined
              dense
              style="min-width: 300px;"
            >
              <template v-slot:append>
                <q-icon name="search" />
              </template>
            </q-input>
          </div>
  
          <div class="items-grid">
            <div 
              v-for="item in filteredItems" 
              :key="item.id"
              class="menu-item-card"
            >
              <div class="item-image" v-if="item.image">
                <img :src="item.image" :alt="item.name" />
              </div>
              <div class="item-content">
                <div class="item-header">
                  <div class="item-name">{{ item.name }}</div>
                  <div class="item-price">${{ item.price }}</div>
                </div>
                <div class="item-description">{{ item.description }}</div>
                <div class="item-details">
                  <div class="detail">
                    <q-icon name="schedule" />
                    {{ item.prepTime }} min
                  </div>
                  <div class="detail">
                    <q-icon name="kitchen" />
                    {{ item.kitchen }}
                  </div>
                </div>
                <div class="item-availability">
                  <q-toggle 
                    v-model="item.available" 
                    label="Available"
                    @update:model-value="updateAvailability(item.id, $event)"
                  />
                </div>
              </div>
              <div class="item-actions">
                <q-btn icon="edit" flat @click="editItem(item)" />
                <q-btn icon="delete" flat color="negative" @click="deleteItem(item.id)" />
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Add Item Dialog -->
      <q-dialog v-model="showItemDialog">
        <q-card style="min-width: 500px;">
          <q-card-section>
            <div class="text-h6">Add Menu Item</div>
          </q-card-section>
  
          <q-card-section class="q-pt-none">
            <q-form @submit="saveItem" class="q-gutter-md">
              <q-input
                v-model="newItem.name"
                label="Item Name"
                required
                outlined
              />
              <q-input
                v-model="newItem.price"
                label="Price"
                type="number"
                min="0"
                step="0.01"
                required
                outlined
              />
              <q-input
                v-model="newItem.description"
                label="Description"
                type="textarea"
                outlined
              />
              <q-input
                v-model="newItem.prepTime"
                label="Preparation Time (minutes)"
                type="number"
                min="1"
                required
                outlined
              />
              <q-select
                v-model="newItem.categoryId"
                :options="categories"
                label="Category"
                option-label="name"
                option-value="id"
                required
                outlined
              />
              <q-select
                v-model="newItem.kitchen"
                :options="kitchens"
                label="Kitchen"
                required
                outlined
              />
            </q-form>
          </q-card-section>
  
          <q-card-actions align="right">
            <q-btn label="Cancel" flat v-close-popup />
            <q-btn label="Save" color="primary" @click="saveItem" />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </div>
  </template>
  
  <script>
  import { ref, computed, onMounted } from 'vue'
  import { useQuasar } from 'quasar'
  
  export default {
    name: 'MenuManagement',
    setup() {
      const $q = useQuasar()
      
      const selectedCategory = ref(1)
      const searchQuery = ref('')
      const showItemDialog = ref(false)
      const showCategoryDialog = ref(false)
  
      // Mock data
      const categories = ref([
        { id: 1, name: 'Appetizers', itemCount: 8 },
        { id: 2, name: 'Main Course', itemCount: 15 },
        { id: 3, name: 'Desserts', itemCount: 6 },
        { id: 4, name: 'Drinks', itemCount: 12 }
      ])
  
      const menuItems = ref([
        { id: 1, name: 'Bruschetta', price: 8.99, description: 'Toasted bread with tomatoes', prepTime: 10, kitchen: 'Cold Kitchen', categoryId: 1, available: true },
        { id: 2, name: 'Caesar Salad', price: 12.99, description: 'Fresh romaine with Caesar dressing', prepTime: 8, kitchen: 'Cold Kitchen', categoryId: 1, available: true },
        { id: 3, name: 'Margherita Pizza', price: 14.99, description: 'Classic pizza with tomato and mozzarella', prepTime: 15, kitchen: 'Main Kitchen', categoryId: 2, available: true },
        { id: 4, name: 'Burger', price: 16.99, description: 'Beef patty with cheese and vegetables', prepTime: 12, kitchen: 'Grill Station', categoryId: 2, available: true }
      ])
  
      const kitchens = ref(['Main Kitchen', 'Cold Kitchen', 'Grill Station', 'Bar', 'Pastry'])
  
      const newItem = ref({
        name: '',
        price: 0,
        description: '',
        prepTime: 15,
        categoryId: null,
        kitchen: '',
        available: true
      })
  
      const selectedCategoryName = computed(() => {
        const category = categories.value.find(c => c.id === selectedCategory.value)
        return category?.name || 'All'
      })
  
      const filteredItems = computed(() => {
        let items = menuItems.value.filter(item => item.categoryId === selectedCategory.value)
        
        if (searchQuery.value) {
          const query = searchQuery.value.toLowerCase()
          items = items.filter(item => 
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
          )
        }
        
        return items
      })
  
      const selectCategory = (categoryId) => {
        selectedCategory.value = categoryId
      }
  
      const saveItem = () => {
        // Add the new item to the menu
        const newId = Math.max(...menuItems.value.map(item => item.id)) + 1
        menuItems.value.push({
          ...newItem.value,
          id: newId
        })
        
        // Update category count
        const category = categories.value.find(c => c.id === newItem.value.categoryId)
        if (category) {
          category.itemCount++
        }
        
        $q.notify({
          type: 'positive',
          message: 'Menu item added successfully'
        })
        
        showItemDialog.value = false
        resetNewItem()
      }
  
      const editItem = (item) => {
        $q.notify({
          message: `Editing ${item.name}`,
          type: 'info'
        })
      }
  
      const deleteItem = (itemId) => {
        $q.dialog({
          title: 'Confirm Delete',
          message: 'Are you sure you want to delete this menu item?',
          cancel: true,
          persistent: true
        }).onOk(() => {
          const index = menuItems.value.findIndex(item => item.id === itemId)
          if (index > -1) {
            const item = menuItems.value[index]
            menuItems.value.splice(index, 1)
            
            // Update category count
            const category = categories.value.find(c => c.id === item.categoryId)
            if (category && category.itemCount > 0) {
              category.itemCount--
            }
            
            $q.notify({
              type: 'positive',
              message: 'Menu item deleted'
            })
          }
        })
      }
  
      const updateAvailability = (itemId, available) => {
        const item = menuItems.value.find(item => item.id === itemId)
        if (item) {
          item.available = available
          $q.notify({
            message: `${item.name} ${available ? 'enabled' : 'disabled'}`,
            type: available ? 'positive' : 'warning'
          })
        }
      }
  
      const resetNewItem = () => {
        newItem.value = {
          name: '',
          price: 0,
          description: '',
          prepTime: 15,
          categoryId: selectedCategory.value,
          kitchen: '',
          available: true
        }
      }
  
      onMounted(() => {
        resetNewItem()
      })
  
      return {
        selectedCategory,
        searchQuery,
        showItemDialog,
        showCategoryDialog,
        categories,
        menuItems,
        kitchens,
        newItem,
        selectedCategoryName,
        filteredItems,
        selectCategory,
        saveItem,
        editItem,
        deleteItem,
        updateAvailability
      }
    }
  }
  </script>
  
  <style scoped>
  .menu-management {
    padding: 20px;
    max-width: 1400px;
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
  
  .header-actions {
    display: flex;
    gap: 10px;
  }
  
  .menu-content {
    display: grid;
    grid-template-columns: 250px 1fr;
    gap: 30px;
  }
  
  .categories-sidebar {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 20px 0;
  }
  
  .category-item {
    padding: 15px 20px;
    cursor: pointer;
    border-left: 4px solid transparent;
    transition: all 0.2s ease;
  }
  
  .category-item:hover {
    background: #f5f5f5;
  }
  
  .category-item.active {
    background: #e3f2fd;
    border-left-color: #1976d2;
  }
  
  .category-name {
    font-weight: 500;
    margin-bottom: 5px;
  }
  
  .item-count {
    font-size: 12px;
    color: #666;
  }
  
  .menu-items-section {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 20px;
  }
  
  .items-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  
  .items-header h2 {
    margin: 0;
    color: #333;
  }
  
  .items-grid {
    display: grid;
    gap: 20px;
  }
  
  .menu-item-card {
    display: grid;
    grid-template-columns: 100px 1fr auto;
    gap: 15px;
    padding: 15px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    transition: all 0.2s ease;
  }
  
  .menu-item-card:hover {
    border-color: #1976d2;
    box-shadow: 0 2px 8px rgba(25, 118, 210, 0.2);
  }
  
  .item-image {
    width: 100px;
    height: 100px;
    background: #f5f5f5;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
  }
  
  .item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 6px;
  }
  
  .item-content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  
  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 8px;
  }
  
  .item-name {
    font-weight: bold;
    font-size: 1.1rem;
  }
  
  .item-price {
    font-weight: bold;
    color: #1976d2;
    font-size: 1.1rem;
  }
  
  .item-description {
    color: #666;
    margin-bottom: 10px;
    line-height: 1.4;
  }
  
  .item-details {
    display: flex;
    gap: 15px;
    margin-bottom: 10px;
  }
  
  .detail {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.9rem;
    color: #666;
  }
  
  .item-availability {
    margin-top: auto;
  }
  
  .item-actions {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  </style>