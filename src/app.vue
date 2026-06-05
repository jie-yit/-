<template>
  <div id="app">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    <BottomNav v-if="showBottomNav" />
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useOrdersStore } from '@/stores/orders'
import { useAddressesStore } from '@/stores/addresses'
import BottomNav from '@/components/BottomNav.vue'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const ordersStore = useOrdersStore()
const addressesStore = useAddressesStore()

const noNavRoutes = ['Register', 'Login', 'ForgotPassword', 'MFA', 'ProductDetail', 'Checkout', 'OrderDetail', 'AddAddress', 'EditAddress', 'NotFound']

const showBottomNav = computed(() => {
  const currentRoute = router.currentRoute.value.name
  return !noNavRoutes.includes(currentRoute) && userStore.isAuthenticated
})

onMounted(() => {
  userStore.restoreFromStorage()
  cartStore.loadCart()
  favoritesStore.loadFavorites()
  ordersStore.loadOrders()
  addressesStore.loadAddresses()
})
</script>

<style lang="scss">
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.status-pending { color: $warning-color; }
.status-processing { color: $primary-color; }
.status-completed { color: $success-color; }
.status-cancelled { color: $error-color; }
.status-paid { color: $success-color; }
.status-shipped { color: $primary-color; }
.status-delivered { color: $success-color; }
</style>
