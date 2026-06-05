import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/HomeView.vue'),
      meta: { requiresAuth: false }
    },
    
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/auth/RegisterView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/forgot-password',
      name: 'ForgotPassword',
      component: () => import('@/views/auth/ForgotPasswordView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/mfa',
      name: 'MFA',
      component: () => import('@/views/auth/MFAView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/account-security',
      name: 'AccountSecurity',
      component: () => import('@/views/auth/AccountSecurityView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('@/views/auth/ProfileView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/profile/edit',
      name: 'EditProfile',
      component: () => import('@/views/auth/EditProfileView.vue'),
      meta: { requiresAuth: true }
    },

    {
      path: '/products',
      name: 'Products',
      component: () => import('@/views/ecommerce/ProductListView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/products/:categoryId',
      name: 'ProductsByCategory',
      component: () => import('@/views/ecommerce/ProductListView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/product/:id',
      name: 'ProductDetail',
      component: () => import('@/views/ecommerce/ProductDetailView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/cart',
      name: 'Cart',
      component: () => import('@/views/ecommerce/CartView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/checkout',
      name: 'Checkout',
      component: () => import('@/views/ecommerce/CheckoutView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/orders',
      name: 'Orders',
      component: () => import('@/views/ecommerce/OrderListView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/order/:id',
      name: 'OrderDetail',
      component: () => import('@/views/ecommerce/OrderDetailView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/addresses',
      name: 'Addresses',
      component: () => import('@/views/ecommerce/AddressListView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/address/add',
      name: 'AddAddress',
      component: () => import('@/views/ecommerce/AddressFormView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/address/:id/edit',
      name: 'EditAddress',
      component: () => import('@/views/ecommerce/AddressFormView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/favorites',
      name: 'Favorites',
      component: () => import('@/views/ecommerce/FavoritesView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/change-password',
      name: 'ChangePassword',
      component: () => import('@/views/auth/ChangePasswordView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/bind-phone',
      name: 'BindPhone',
      component: () => import('@/views/auth/BindPhoneView.vue'),
      meta: { requiresAuth: true }
    },

    {
      path: '/messages',
      name: 'Messages',
      component: () => import('@/views/system/MessageCenterView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('@/views/system/SettingsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/help',
      name: 'Help',
      component: () => import('@/views/system/HelpCenterView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('@/views/system/AboutView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/admin',
      name: 'Admin',
      component: () => import('@/views/system/AdminView.vue'),
      meta: { requiresAuth: true, requiresAdmin: true }
    },
    {
      path: '/404',
      name: 'NotFound',
      component: () => import('@/views/system/NotFoundView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404'
    }
  ]
})

router.beforeEach(async (to, from, next) => {
  const { useUserStore } = await import('@/stores/user')
  const userStore = useUserStore()

  if (!userStore.isAuthenticated) {
    userStore.restoreFromStorage()
  }

  if (to.meta.requiresAuth && !userStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }

  if (to.meta.requiresAdmin && !userStore.isAdmin) {
    next({ name: 'NotFound' })
    return
  }

  if (to.meta.requiresGuest && userStore.isAuthenticated) {
    next({ name: 'Home' })
    return
  }

  next()
})

export default router
