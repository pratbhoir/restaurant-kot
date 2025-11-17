import KitchenLayout from '@/layouts/KitchenLayout.vue'

export default [
  {
    path: '/kitchen',
    component: KitchenLayout,
    meta: {
      requiresAuth: true,
      requiresRestaurant: true,
      roles: ['CHEF', 'KITCHEN_STAFF', 'ADMIN']
    },
    children: [
      {
        path: 'dashboard',
        name: 'kitchen-dashboard',
        component: () => import('@/views/kitchen/KDSDashboard.vue')
      },
      {
        path: 'station/:stationId',
        name: 'station-detail',
        component: () => import('@/views/kitchen/StationDetail.vue'),
        props: true
      },
      {
        path: 'settings',
        name: 'kitchen-settings',
        component: () => import('@/views/kitchen/KitchenSettings.vue')
      },
      {
        path: '',
        redirect: '/kitchen/dashboard'
      }
    ]
  }
]