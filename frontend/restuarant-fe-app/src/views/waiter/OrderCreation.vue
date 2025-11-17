<template>
    <div class="order-creation">
      <div class="page-header">
        <h1>Create New Order</h1>
        <q-btn 
          label="Back to Tables" 
          icon="arrow_back" 
          @click="$router.push('/waiter/tables')"
          color="secondary"
        />
      </div>
  
      <div class="order-content">
        <div class="order-info">
          <h2>Table {{ tableId }}</h2>
          <div class="guest-count">
            <label>Number of Guests:</label>
            <q-input 
              v-model.number="guestCount" 
              type="number" 
              min="1" 
              max="20"
              style="max-width: 100px;"
            />
          </div>
        </div>
  
        <div class="order-layout">
          <!-- Menu Section -->
          <div class="menu-section">
            <div class="categories">
              <q-btn 
                v-for="category in categories" 
                :key="category.id"
                :label="category.name"
                :color="selectedCategory === category.id ? 'primary' : 'grey'"
                @click="selectCategory(category.id)"
              />
            </div>
  
            <div class="menu-items">
              <div 
                v-for="item in filteredItems" 
                :key="item.id"
                class="menu-item-card"
              >
                <div class="item-info">
                  <div class="item-name">{{ item.name }}</div>
                  <div class="item-price">${{ item.price }}</div>
                  <div class="item-description">{{ item.description }}</div>
                  <div class="item-details">
                    <span class="prep-time">⏱️ {{ item.prepTime }} min</span>
                    <span class="item-kitchen">{{ item.kitchen }}</span>
                  </div>
                </div>
                <q-btn 
                  icon="add" 
                  color="primary" 
                  @click="addToOrder(item)"
                  :disabled="!item.available"
                />
              </div>
            </div>
          </div>
  
          <!-- Order Summary -->
          <div class="order-summary">
            <h3>Current Order</h3>
            
            <div class="order-items" v-if="orderItems.length > 0">
              <div 
                v-for="(item, index) in orderItems" 
                :key="index"
                class="order-item"
              >
                <div class="item-main">
                  <span class="quantity">{{ item.quantity }}x</span>
                  <span class="name">{{ item.name }}</span>
                  <span class="price">${{ (item.price * item.quantity).toFixed(2) }}</span>
                </div>
                <div class="item-actions">
                  <q-btn 
                    icon="remove" 
                    size="sm" 
                    @click="decreaseQuantity(index)"
                    :disabled="item.quantity <= 1"
                  />
                  <q-btn 
                    icon="add" 
                    size="sm" 
                    @click="increaseQuantity(index)"
                  />
                  <q-btn 
                    icon="delete" 
                    size="sm" 
                    color="negative"
                    @click="removeItem(index)"
                  />
                </div>
              </div>
            </div>
  
            <div v-else class="empty-order">
              <p>No items added yet</p>
            </div>
  
            <div class="order-total">
              <div class="subtotal">Subtotal: ${{ subtotal.toFixed(2) }}</div>
              <div class="tax">Tax (8%): ${{ tax.toFixed(2) }}</div>
              <div class="total">Total: ${{ total.toFixed(2) }}</div>
            </div>
  
            <div class="order-actions">
              <q-btn 
                label="Submit Order" 
                color="primary" 
                size="lg"
                class="full-width"
                @click="submitOrder"
                :disabled="orderItems.length === 0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, computed, onMounted } from 'vue'
  import { useQuasar } from 'quasar'
  import { useRouter } from 'vue-router'
  
  export default {
    name: 'OrderCreation',
    props: {
      tableId: {
        type: [String, Number],
        default: 'new'
      }
    },
    setup(props) {
      const $q = useQuasar()
      const router = useRouter()
      
      const guestCount = ref(2)
      const selectedCategory = ref(1)
      const orderItems = ref([])
  
      // Mock data
      const categories = ref([
        { id: 1, name: 'Appetizers' },
        { id: 2, name: 'Main Course' },
        { id: 3, name: 'Desserts' },
        { id: 4, name: 'Drinks' }
      ])
  
      const menuItems = ref([
        { id: 1, name: 'Bruschetta', price: 8.99, description: 'Toasted bread with tomatoes', prepTime: 10, kitchen: 'Cold Kitchen', category: 1, available: true },
        { id: 2, name: 'Caesar Salad', price: 12.99, description: 'Fresh romaine with Caesar dressing', prepTime: 8, kitchen: 'Cold Kitchen', category: 1, available: true },
        { id: 3, name: 'Margherita Pizza', price: 14.99, description: 'Classic pizza with tomato and mozzarella', prepTime: 15, kitchen: 'Main Kitchen', category: 2, available: true },
        { id: 4, name: 'Burger', price: 16.99, description: 'Beef patty with cheese and vegetables', prepTime: 12, kitchen: 'Grill Station', category: 2, available: true },
        { id: 5, name: 'Pasta Carbonara', price: 18.99, description: 'Creamy pasta with bacon and cheese', prepTime: 20, kitchen: 'Main Kitchen', category: 2, available: true },
        { id: 6, name: 'Chocolate Cake', price: 7.99, description: 'Rich chocolate dessert', prepTime: 5, kitchen: 'Pastry', category: 3, available: true },
        { id: 7, name: 'Coke', price: 2.99, description: 'Carbonated soft drink', prepTime: 1, kitchen: 'Bar', category: 4, available: true }
      ])
  
      const filteredItems = computed(() => 
        menuItems.value.filter(item => item.category === selectedCategory.value && item.available)
      )
  
      const subtotal = computed(() => 
        orderItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      )
  
      const tax = computed(() => subtotal.value * 0.08)
      const total = computed(() => subtotal.value + tax.value)
  
      const selectCategory = (categoryId) => {
        selectedCategory.value = categoryId
      }
  
      const addToOrder = (item) => {
        const existingItem = orderItems.value.find(orderItem => orderItem.id === item.id)
        if (existingItem) {
          existingItem.quantity++
        } else {
          orderItems.value.push({
            ...item,
            quantity: 1
          })
        }
      }
  
      const increaseQuantity = (index) => {
        orderItems.value[index].quantity++
      }
  
      const decreaseQuantity = (index) => {
        if (orderItems.value[index].quantity > 1) {
          orderItems.value[index].quantity--
        }
      }
  
      const removeItem = (index) => {
        orderItems.value.splice(index, 1)
      }
  
      const submitOrder = () => {
        $q.notify({
          type: 'positive',
          message: `Order submitted for Table ${props.tableId}!`
        })
        
        // Simulate order processing
        setTimeout(() => {
          router.push('/waiter/orders')
        }, 1500)
      }
  
      return {
        guestCount,
        selectedCategory,
        orderItems,
        categories,
        menuItems,
        filteredItems,
        subtotal,
        tax,
        total,
        selectCategory,
        addToOrder,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        submitOrder
      }
    }
  }
  </script>
  
  <style scoped>
  .order-creation {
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
  
  .order-content {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .order-info {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  .order-info h2 {
    margin: 0 0 15px 0;
  }
  
  .guest-count {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .order-layout {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 30px;
  }
  
  .menu-section {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  .categories {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }
  
  .menu-items {
    display: grid;
    gap: 15px;
  }
  
  .menu-item-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    transition: all 0.2s ease;
  }
  
  .menu-item-card:hover {
    border-color: #1976d2;
    box-shadow: 0 2px 8px rgba(25, 118, 210, 0.2);
  }
  
  .item-info {
    flex: 1;
  }
  
  .item-name {
    font-weight: bold;
    font-size: 1.1rem;
    margin-bottom: 5px;
  }
  
  .item-price {
    font-weight: bold;
    color: #1976d2;
    margin-bottom: 5px;
  }
  
  .item-description {
    color: #666;
    font-size: 0.9rem;
    margin-bottom: 5px;
  }
  
  .item-details {
    display: flex;
    gap: 15px;
    font-size: 0.8rem;
    color: #888;
  }
  
  .order-summary {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    height: fit-content;
    position: sticky;
    top: 20px;
  }
  
  .order-summary h3 {
    margin: 0 0 20px 0;
    color: #333;
  }
  
  .order-items {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;
    max-height: 400px;
    overflow-y: auto;
  }
  
  .order-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    border: 1px solid #e0e0e0;
    border-radius: 6px;
  }
  
  .item-main {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
  }
  
  .quantity {
    font-weight: bold;
    color: #1976d2;
  }
  
  .name {
    flex: 1;
  }
  
  .price {
    font-weight: bold;
  }
  
  .item-actions {
    display: flex;
    gap: 5px;
  }
  
  .empty-order {
    text-align: center;
    padding: 40px;
    color: #666;
    font-style: italic;
  }
  
  .order-total {
    border-top: 2px solid #e0e0e0;
    padding-top: 15px;
    margin-bottom: 20px;
  }
  
  .subtotal, .tax, .total {
    display: flex;
    justify-content: space-between;
    margin-bottom: 5px;
  }
  
  .total {
    font-weight: bold;
    font-size: 1.1rem;
    border-top: 1px solid #e0e0e0;
    padding-top: 10px;
    margin-top: 10px;
  }
  
  .order-actions {
    margin-top: 20px;
  }
  </style>