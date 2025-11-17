import AdminLayout from '@/layouts/AdminLayout.vue'

export default [
  {
    path: '/admin',
    component: AdminLayout,
    meta: {
      requiresAuth: true,
      requiresRestaurant: true,
      roles: ['ADMIN']
    },
    children: [
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: () => import('@/views/admin/Dashboard.vue')
      },
      {
        path: 'menu',
        name: 'menu-management',
        component: () => import('@/views/admin/MenuManagement.vue')
      },
      {
        path: 'stations',
        name: 'station-management',
        component: () => import('@/views/admin/StationManagement.vue')
      },
      {
        path: 'users',
        name: 'user-management',
        component: () => import('@/views/admin/UserManagement.vue')
      },
      {
        path: 'analytics',
        name: 'analytics',
        component: () => import('@/views/admin/Analytics.vue')
      },
      {
        path: '',
        redirect: '/admin/dashboard'
      }
    ]
  }
]