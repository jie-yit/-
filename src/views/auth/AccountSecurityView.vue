<template>
  <div class="account-security-view">
    <Header title="账户安全" />

    <div class="security-content">
      <div class="security-section">
        <h2 class="section-title">登录安全</h2>
        
        <div class="security-item" @click="goToChangePassword">
          <div class="item-icon">🔐</div>
          <div class="item-info">
            <h3>修改密码</h3>
            <p>定期更换密码，保障账户安全</p>
          </div>
          <span class="item-arrow">→</span>
        </div>

        <div class="security-item" @click="goToMFA">
          <div class="item-icon">🔑</div>
          <div class="item-info">
            <h3>多因素认证</h3>
            <p>{{ hasPhone ? '已绑定手机，可使用短信验证' : '绑定手机以启用多因素认证' }}</p>
          </div>
          <span class="item-arrow">→</span>
        </div>

        <div class="security-item" @click="goToBindPhone">
          <div class="item-icon">📱</div>
          <div class="item-info">
            <h3>绑定手机</h3>
            <p>{{ hasPhone ? `已绑定: ${maskedPhone}` : '未绑定手机' }}</p>
          </div>
          <span class="item-arrow">→</span>
        </div>
      </div>

      <div class="security-section">
        <h2 class="section-title">登录记录</h2>
        
        <div class="login-history">
          <div 
            v-for="(record, index) in loginHistory" 
            :key="index"
            class="history-item"
          >
            <div class="history-icon">{{ record.icon }}</div>
            <div class="history-info">
              <div class="history-header">
                <span class="history-device">{{ record.device }}</span>
                <span :class="['history-status', record.status]">{{ record.status === 'current' ? '当前登录' : '已退出' }}</span>
              </div>
              <p class="history-time">{{ record.time }}</p>
              <p class="history-ip">{{ record.ip }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="security-section">
        <div class="security-item danger" @click="handleLogoutAll">
          <div class="item-icon">🚪</div>
          <div class="item-info">
            <h3>退出所有设备</h3>
            <p>退出当前账户在所有设备上的登录状态</p>
          </div>
          <span class="item-arrow">→</span>
        </div>
      </div>
    </div>

    <BottomNav />

    <Toast 
      v-model="showToast" 
      :message="toastMessage" 
      :type="toastType" 
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import Header from '@/components/Header.vue'
import BottomNav from '@/components/BottomNav.vue'
import Toast from '@/components/Toast.vue'

const router = useRouter()
const userStore = useUserStore()

const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

const hasPhone = computed(() => !!userStore.phone)

const maskedPhone = computed(() => {
  const phone = userStore.phone
  if (phone) {
    return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  }
  return ''
})

const loginHistory = [
  { device: 'Chrome 浏览器', status: 'current', time: '刚刚', ip: '192.168.1.100', icon: '💻' },
  { device: 'Safari 浏览器', status: 'logout', time: '今天 14:30', ip: '192.168.1.101', icon: '📱' },
  { device: '微信小程序', status: 'logout', time: '昨天 20:15', ip: '10.0.0.1', icon: '💬' },
  { device: 'Chrome 浏览器', status: 'logout', time: '3天前', ip: '192.168.1.102', icon: '🖥️' }
]

const goToChangePassword = () => {
  router.push({ name: 'ChangePassword' })
}

const goToMFA = () => {
  router.push({ name: 'MFA' })
}

const goToBindPhone = () => {
  router.push({ name: 'BindPhone' })
}

const handleLogoutAll = () => {
  toastMessage.value = '已退出所有设备'
  toastType.value = 'success'
  showToast.value = true
}
</script>

<style lang="scss">
.account-security-view {
  min-height: 100vh;
  background: $bg-color;
  padding-bottom: 80px;

  .security-content {
    padding: $spacing-lg;
  }

  .security-section {
    background: $bg-white;
    border-radius: $radius-lg;
    padding: $spacing-lg;
    margin-bottom: $spacing-md;

    .section-title {
      font-size: $font-size-sm;
      font-weight: 600;
      color: $text-secondary;
      margin-bottom: $spacing-md;
      padding-left: $spacing-sm;
    }
  }

  .security-item {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    padding: $spacing-md $spacing-sm;
    border-radius: $radius-md;
    cursor: pointer;
    transition: background 0.2s ease;

    &:active {
      background: $bg-gray;
    }

    &.danger {
      .item-icon, h3 {
        color: $error-color;
      }
    }

    .item-icon {
      font-size: 24px;
    }

    .item-info {
      flex: 1;

      h3 {
        font-size: $font-size-base;
        font-weight: 500;
        color: $text-primary;
        margin-bottom: 2px;
      }

      p {
        font-size: 12px;
        color: $text-secondary;
      }
    }

    .item-arrow {
      font-size: $font-size-lg;
      color: $text-placeholder;
    }
  }

  .login-history {
    .history-item {
      display: flex;
      align-items: center;
      gap: $spacing-md;
      padding: $spacing-md $spacing-sm;
      border-bottom: 1px solid $border-light;

      &:last-child {
        border-bottom: none;
      }

      .history-icon {
        font-size: 24px;
      }

      .history-info {
        flex: 1;

        .history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;

          .history-device {
            font-size: $font-size-sm;
            font-weight: 500;
            color: $text-primary;
          }

          .history-status {
            font-size: 10px;
            padding: 2px 8px;
            border-radius: $radius-sm;

            &.current {
              background: rgba($success-color, 0.1);
              color: $success-color;
            }

            &.logout {
              background: rgba($text-placeholder, 0.1);
              color: $text-secondary;
            }
          }
        }

        .history-time, .history-ip {
          font-size: 12px;
          color: $text-secondary;
        }
      }
    }
  }
}
</style>
