import WaiterLayout from '@/layouts/WaiterLayout.vue'

export default [
  {
    path: '/waiter',
    component: WaiterLayout,
    meta: {
      requiresAuth: true,
      requiresRestaurant: true,
      roles: ['WAITER', 'ADMIN']
    },
    children: [
      {
        path: 'dashboard',
        name: 'waiter-dashboard',
        component: () => import('@/views/waiter/Dashboard.vue')
      },
      {
        path: 'tables',
        name: 'waiter-tables',
        component: () => import('@/views/waiter/TableManagement.vue')
      },
      {
        path: 'orders',
        name: 'waiter-orders',
        component: () => import('@/views/waiter/OrderTracking.vue')
      },
      {
        path: 'order/new',
        name: 'waiter-order-new',
        component: () => import('@/views/waiter/OrderCreation.vue')
      },
      {
        path: 'order/:tableId',
        name: 'waiter-order-creation',
        component: () => import('@/views/waiter/OrderCreation.vue'),
        props: true
      },
      {
        path: '',
        redirect: '/waiter/dashboard'
      }
    ]
  }
]