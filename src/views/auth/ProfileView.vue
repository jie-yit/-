<template>
  <div class="profile-view">
    <div v-if="isAuthenticated" class="profile-header">
      <div class="user-info">
        <img :src="userInfo.avatar" :alt="userInfo.username" class="avatar" />
        <div class="user-detail">
          <h2 class="username">{{ userInfo.username }}</h2>
          <p class="user-role">{{ isAdmin ? '管理员' : '普通用户' }}</p>
        </div>
      </div>
      <el-button type="text" class="edit-btn" @click="goToEditProfile">
        <span>编辑资料</span>
        <el-icon><Key /></el-icon>
      </el-button>
    </div>

    <div v-else class="guest-header">
      <div class="guest-avatar">
        <el-icon size="48" color="white"><User /></el-icon>
      </div>
      <div class="guest-info">
        <p class="guest-title">欢迎来到个人中心</p>
        <p class="guest-desc">登录后享受更多专属服务</p>
      </div>
    </div>

    <div v-if="isAuthenticated" class="profile-stats">
      <el-statistic class="stat-item" title="订单" :value="ordersCount" />
      <div class="stat-divider"></div>
      <el-statistic class="stat-item" title="收藏" :value="favoritesCount" />
      <div class="stat-divider"></div>
      <el-statistic class="stat-item" title="地址" :value="addressesCount" />
    </div>

    <div v-else class="guest-actions">
      <el-button type="primary" class="btn-primary" @click="goToLogin">
        <el-icon><Key /></el-icon>
        立即登录
      </el-button>
      <el-button class="btn-secondary" @click="goToRegister">
        <el-icon><Key /></el-icon>
        免费注册
      </el-button>
    </div>

    <div v-if="isAuthenticated" class="profile-content">
      <el-card class="menu-card">
        <el-menu default-active="1" class="menu-list">
          <el-menu-item index="1" @click="goToOrders">
            <el-icon><List /></el-icon>
            <span>我的订单</span>
            <el-badge v-if="pendingOrdersCount > 0" :value="pendingOrdersCount" class="menu-badge" />
          </el-menu-item>
          <el-menu-item index="2" @click="goToFavorites">
            <el-icon><Star /></el-icon>
            <span>我的收藏</span>
          </el-menu-item>
          <el-menu-item index="3" @click="goToAddresses">
            <el-icon><Key /></el-icon>
            <span>收货地址</span>
          </el-menu-item>
          <el-menu-item index="4" @click="goToCart">
            <el-icon><ShoppingCart /></el-icon>
            <span>购物车</span>
            <el-badge v-if="cartCount > 0" :value="cartCount" class="menu-badge" />
          </el-menu-item>
        </el-menu>
      </el-card>

      <el-card class="menu-card">
        <el-menu default-active="5" class="menu-list">
          <el-menu-item index="5" @click="goToAccountSecurity">
            <el-icon><Lock /></el-icon>
            <span>账户安全</span>
          </el-menu-item>
          <el-menu-item index="6" @click="goToMessages">
            <el-icon><Key /></el-icon>
            <span>消息中心</span>
            <el-badge :value="3" class="menu-badge" />
          </el-menu-item>
          <el-menu-item index="7" @click="goToSettings">
            <el-icon><Key /></el-icon>
            <span>设置</span>
          </el-menu-item>
          <el-menu-item index="8" @click="goToHelp">
            <el-icon><Lock /></el-icon>
            <span>帮助中心</span>
          </el-menu-item>
        </el-menu>
      </el-card>

      <el-card v-if="isAdmin" class="menu-card admin-card">
        <el-menu default-active="9" class="menu-list">
          <el-menu-item index="9" @click="goToAdmin">
            <el-icon><Key /></el-icon>
            <span>管理员后台</span>
          </el-menu-item>
        </el-menu>
      </el-card>

      <el-card class="menu-card danger-card">
        <el-menu default-active="10" class="menu-list">
          <el-menu-item index="10" @click="handleLogout">
            <el-icon><Lock /></el-icon>
            <span>退出登录</span>
          </el-menu-item>
        </el-menu>
      </el-card>
    </div>

    <div v-else class="guest-content">
      <el-card class="menu-card">
        <el-menu default-active="1" class="menu-list">
          <el-menu-item index="1" @click="goToOrders">
            <el-icon><List /></el-icon>
            <span>我的订单</span>
          </el-menu-item>
          <el-menu-item index="2" @click="goToFavorites">
            <el-icon><Star /></el-icon>
            <span>我的收藏</span>
          </el-menu-item>
          <el-menu-item index="3" @click="goToAddresses">
            <el-icon><Key /></el-icon>
            <span>收货地址</span>
          </el-menu-item>
          <el-menu-item index="4" @click="goToCart">
            <el-icon><ShoppingCart /></el-icon>
            <span>购物车</span>
            <el-badge v-if="cartCount > 0" :value="cartCount" class="menu-badge" />
          </el-menu-item>
        </el-menu>
      </el-card>

      <el-card class="menu-card">
        <el-menu default-active="5" class="menu-list">
          <el-menu-item index="5" @click="goToHelp">
            <el-icon><Lock /></el-icon>
            <span>帮助中心</span>
          </el-menu-item>
          <el-menu-item index="6" @click="goToAbout">
            <el-icon><Key /></el-icon>
            <span>关于我们</span>
          </el-menu-item>
        </el-menu>
      </el-card>
    </div>

    <BottomNav />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useOrdersStore } from '@/stores/orders'
import { useAddressesStore } from '@/stores/addresses'
import BottomNav from '@/components/BottomNav.vue'
import { 
  User, Lock, ShoppingCart, Star, List, Key 
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const ordersStore = useOrdersStore()
const addressesStore = useAddressesStore()

const isAuthenticated = computed(() => userStore.isAuthenticated)
const userInfo = computed(() => userStore.userInfo)
const isAdmin = computed(() => userStore.isAdmin)

const cartCount = computed(() => cartStore.totalCount)
const favoritesCount = computed(() => favoritesStore.totalCount)
const ordersCount = computed(() => ordersStore.orders.length)
const pendingOrdersCount = computed(() => ordersStore.pendingCount)
const addressesCount = computed(() => addressesStore.addresses.filter(a => a.userId === userStore.userId).length)

const goToLogin = () => {
  router.push({ name: 'Login' })
}

const goToRegister = () => {
  router.push({ name: 'Register' })
}

const goToEditProfile = () => {
  router.push({ name: 'EditProfile' })
}

const goToOrders = () => {
  router.push({ name: 'Orders' })
}

const goToFavorites = () => {
  router.push({ name: 'Favorites' })
}

const goToAddresses = () => {
  router.push({ name: 'Addresses' })
}

const goToCart = () => {
  router.push({ name: 'Cart' })
}

const goToAccountSecurity = () => {
  router.push({ name: 'AccountSecurity' })
}

const goToMessages = () => {
  router.push({ name: 'Messages' })
}

const goToSettings = () => {
  router.push({ name: 'Settings' })
}

const goToHelp = () => {
  router.push({ name: 'Help' })
}

const goToAbout = () => {
  router.push({ name: 'About' })
}

const goToAdmin = () => {
  router.push({ name: 'Admin' })
}

const handleLogout = () => {
  userStore.logout()
  ElMessage.success('已退出登录')
  setTimeout(() => {
    router.push({ name: 'Home' })
  }, 1500)
}
</script>

<style lang="scss">
.profile-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;

  .profile-header {
    background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
    padding: 24px 16px;
    padding-top: calc(24px + env(safe-area-inset-top));
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    .user-info {
      display: flex;
      gap: 12px;

      .avatar {
        width: 70px;
        height: 70px;
        border-radius: 50%;
        border: 3px solid rgba(255, 255, 255, 0.5);
        object-fit: cover;
      }

      .user-detail {
        display: flex;
        flex-direction: column;
        justify-content: center;

        .username {
          font-size: 18px;
          font-weight: 600;
          color: white;
          margin-bottom: 4px;
        }

        .user-role {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.8);
        }
      }
    }

    .edit-btn {
      color: white;
      padding: 8px 16px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      font-size: 13px;
    }
  }

  .guest-header {
    background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
    padding: 24px 16px;
    padding-top: calc(24px + env(safe-area-inset-top));
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;

    .guest-avatar {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 12px;
      border: 3px solid rgba(255, 255, 255, 0.4);
    }

    .guest-info {
      .guest-title {
        font-size: 18px;
        font-weight: 600;
        color: white;
        margin-bottom: 4px;
      }

      .guest-desc {
        font-size: 13px;
        color: rgba(255, 255, 255, 0.8);
      }
    }
  }

  .profile-stats {
    display: flex;
    justify-content: center;
    align-items: center;
    background: white;
    margin: -16px 16px 12px;
    border-radius: 12px;
    padding: 16px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

    .stat-item {
      flex: 1;
      text-align: center;

      :deep(.el-statistic__value) {
        font-size: 20px;
        font-weight: 700;
        color: #1f2937;
      }

      :deep(.el-statistic__label) {
        font-size: 12px;
        color: #6b7280;
      }
    }

    .stat-divider {
      width: 1px;
      height: 40px;
      background: #e5e7eb;
    }
  }

  .guest-actions {
    display: flex;
    gap: 12px;
    margin: -16px 16px 12px;
    padding: 16px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

    .btn-primary, .btn-secondary {
      flex: 1;
      height: 48px;
      font-size: 15px;
      font-weight: 600;
      border-radius: 8px;
    }

    .btn-primary {
      background: linear-gradient(135deg, #ff4400 0%, #ff6b35 100%);
      border: none;
      color: white;
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
      border: none;
    }
  }

  .profile-content, .guest-content {
    padding: 0 16px;
  }

  .menu-card {
    margin-bottom: 12px;
    border-radius: 12px;
    overflow: hidden;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

    :deep(.el-card__body) {
      padding: 0;
    }

    .menu-list {
      border: none;

      :deep(.el-menu-item) {
        height: 56px;
        line-height: 56px;
        border-bottom: 1px solid #f3f4f6;
        margin: 0;
        padding: 0 16px;
        gap: 12px;

        &:last-child {
          border-bottom: none;
        }

        &:active {
          background: #f9fafb;
        }
      }

      :deep(.el-menu-item__text) {
        font-size: 15px;
        color: #374151;
      }

      .menu-badge {
        margin-left: auto;
      }
    }

    &.admin-card :deep(.el-menu-item__text) {
      color: #e6a23c;
    }

    &.danger-card :deep(.el-menu-item__text) {
      color: #f56c6c;
    }
  }
}
</style>