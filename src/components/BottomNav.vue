<template>
  <nav class="bottom-nav">
    <button 
      v-for="item in navItems" 
      :key="item.name"
      @click="handleNavClick(item.name)"
      class="nav-item"
      :class="{ active: currentRoute === item.name }"
    >
      <div class="nav-icon-wrapper">
        <span class="nav-icon">{{ item.icon }}</span>
        <div v-if="currentRoute === item.name" class="nav-active-bg"></div>
      </div>
      <span class="nav-label">{{ item.label }}</span>
      <span v-if="item.badge" class="nav-badge">{{ item.badge > 99 ? '99+' : item.badge }}</span>
    </button>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrdersStore } from '@/stores/orders'

const router = useRouter()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()

const currentRoute = computed(() => router.currentRoute.value.name)

const navItems = computed(() => [
  { name: 'Home', label: '首页', icon: '🏠', badge: null },
  { name: 'Products', label: '商品', icon: '📦', badge: null },
  { name: 'Cart', label: '购物车', icon: '🛒', badge: cartStore.totalCount > 0 ? cartStore.totalCount : null },
  { name: 'Orders', label: '订单', icon: '📋', badge: ordersStore.pendingCount > 0 ? ordersStore.pendingCount : null },
  { name: 'Profile', label: '我的', icon: '👤', badge: null }
])

const handleNavClick = (name) => {
  router.push({ name })
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: $bg-white;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.06);
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 100;
  border-radius: $radius-xl $radius-xl 0 0;

  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    position: relative;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: all $transition-fast;

    &:active {
      transform: scale(0.98);
    }

    .nav-icon-wrapper {
      position: relative;
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      margin-bottom: 4px;

      .nav-icon {
        font-size: 24px;
        position: relative;
        z-index: 2;
        transition: all $transition-normal;
      }

      .nav-active-bg {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 36px;
        height: 36px;
        background: rgba($primary-color, 0.1);
        border-radius: 50%;
        animation: scaleIn 0.3s ease;
      }
    }

    .nav-label {
      font-size: $font-size-xs;
      color: $text-secondary;
      transition: all $transition-normal;
      font-weight: 500;
    }

    .nav-badge {
      position: absolute;
      top: 4px;
      right: 50%;
      transform: translateX(16px);
      background: $error-color;
      color: white;
      font-size: 10px;
      font-weight: 600;
      min-width: 18px;
      height: 18px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 5px;
      box-shadow: 0 2px 8px rgba($error-color, 0.4);
      animation: badgePop 0.3s ease;
    }

    &.active {
      .nav-icon-wrapper {
        .nav-icon {
          transform: scale(1.15);
        }
      }

      .nav-label {
        color: $primary-color;
        font-weight: 600;
      }
    }
  }
}

@keyframes scaleIn {
  from {
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}

@keyframes badgePop {
  0% {
    transform: translateX(16px) scale(0);
  }
  50% {
    transform: translateX(16px) scale(1.2);
  }
  100% {
    transform: translateX(16px) scale(1);
  }
}
</style>
