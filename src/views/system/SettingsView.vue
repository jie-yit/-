<template>
  <div class="settings-view">
    <Header title="设置" />

    <div class="settings-container">
      <el-card class="setting-card">
        <template #header>
          <div class="card-header">
            <el-icon><Key /></el-icon>
            <span>主题设置</span>
          </div>
        </template>
        <div class="setting-item">
          <span class="setting-label">应用主题</span>
          <div class="theme-options">
            <el-button 
              v-for="theme in themes" 
              :key="theme.value"
              @click="selectTheme(theme.value)"
              :class="['theme-option', { active: currentTheme === theme.value }]"
            >
              <div class="theme-preview" :class="`theme-${theme.value}`"></div>
              <span>{{ theme.label }}</span>
            </el-button>
          </div>
        </div>
      </el-card>

      <el-card class="setting-card">
        <template #header>
          <div class="card-header">
            <el-icon><User /></el-icon>
            <span>通知设置</span>
          </div>
        </template>
        <div class="setting-item">
          <span class="setting-label">系统通知</span>
          <el-switch v-model="notificationSettings.system" active-color="#ff6b35" />
        </div>
        <div class="setting-item">
          <span class="setting-label">订单通知</span>
          <el-switch v-model="notificationSettings.order" active-color="#ff6b35" />
        </div>
        <div class="setting-item">
          <span class="setting-label">促销通知</span>
          <el-switch v-model="notificationSettings.promotion" active-color="#ff6b35" />
        </div>
      </el-card>

      <el-card class="setting-card">
        <template #header>
          <div class="card-header">
            <el-icon><Lock /></el-icon>
            <span>账户安全</span>
          </div>
        </template>
        <div class="setting-item clickable" @click="goToAccountSecurity">
          <span class="setting-label">修改密码</span>
          <span class="setting-arrow">
            <el-icon><Key /></el-icon>
          </span>
        </div>
        <div class="setting-item clickable" @click="goToAccountSecurity">
          <span class="setting-label">绑定手机</span>
          <span class="setting-value">{{ userStore.phone ? '已绑定' : '去绑定' }}</span>
        </div>
      </el-card>

      <el-card class="setting-card">
        <template #header>
          <div class="card-header">
            <el-icon><Key /></el-icon>
            <span>应用信息</span>
          </div>
        </template>
        <div class="setting-item">
          <span class="setting-label">版本号</span>
          <span class="setting-value">v1.0.0</span>
        </div>
        <div class="setting-item">
          <span class="setting-label">清除缓存</span>
          <el-button type="text" @click="clearCache">清除缓存</el-button>
        </div>
      </el-card>

      <el-card class="setting-card logout-card">
        <el-button type="danger" size="large" @click="handleLogout" class="logout-btn">
          <el-icon><Lock /></el-icon>
          退出登录
        </el-button>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import Header from '@/components/Header.vue'
import { Key, Lock, User } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const userStore = useUserStore()
const router = useRouter()

const themes = ref([
  { value: 'light', label: '浅色主题' },
  { value: 'dark', label: '深色主题' },
  { value: 'auto', label: '跟随系统' }
])

const currentTheme = ref('light')

const notificationSettings = ref({
  system: true,
  order: true,
  promotion: false
})

onMounted(() => {
  const savedTheme = localStorage.getItem('app_theme')
  if (savedTheme) {
    currentTheme.value = savedTheme
  }
  
  const savedNotifications = localStorage.getItem('notification_settings')
  if (savedNotifications) {
    notificationSettings.value = JSON.parse(savedNotifications)
  }
})

const selectTheme = (theme) => {
  currentTheme.value = theme
  localStorage.setItem('app_theme', theme)
  
  const body = document.body
  body.className = `theme-${theme}`
  
  if (theme === 'dark') {
    body.style.backgroundColor = '#1a1a2e'
    document.documentElement.style.setProperty('--bg-color', '#1a1a2e')
    document.documentElement.style.setProperty('--bg-white', '#16213e')
    document.documentElement.style.setProperty('--text-color', '#eaeaea')
  } else if (theme === 'auto') {
    const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (isDarkMode) {
      body.style.backgroundColor = '#1a1a2e'
      document.documentElement.style.setProperty('--bg-color', '#1a1a2e')
      document.documentElement.style.setProperty('--bg-white', '#16213e')
      document.documentElement.style.setProperty('--text-color', '#eaeaea')
    } else {
      body.style.backgroundColor = '#f8f9fa'
      document.documentElement.style.setProperty('--bg-color', '#f8f9fa')
      document.documentElement.style.setProperty('--bg-white', '#ffffff')
      document.documentElement.style.setProperty('--text-color', '#1a1a2e')
    }
  } else {
    body.style.backgroundColor = '#f8f9fa'
    document.documentElement.style.setProperty('--bg-color', '#f8f9fa')
    document.documentElement.style.setProperty('--bg-white', '#ffffff')
    document.documentElement.style.setProperty('--text-color', '#1a1a2e')
  }
  
  ElMessage.success(`已切换到${theme === 'light' ? '浅色' : theme === 'dark' ? '深色' : '跟随系统'}主题`)
}

const clearCache = () => {
  ElMessageBox.confirm(
    '确定要清除所有缓存数据吗？这将删除您的购物车、地址等信息。',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    const keysToRemove = ['cart', 'user_addresses', 'user_orders', 'user_messages', 'app_theme', 'notification_settings']
    keysToRemove.forEach(key => localStorage.removeItem(key))
    ElMessage.success('缓存已清除！')
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}

const handleLogout = () => {
  ElMessageBox.confirm(
    '确定要退出登录吗？',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'question'
    }
  ).then(() => {
    userStore.logout()
    ElMessage.success('已退出登录')
    setTimeout(() => router.push('/login'), 1500)
  }).catch(() => {
    ElMessage.info('已取消操作')
  })
}

const goToAccountSecurity = () => {
  router.push('/account-security')
}

watch(notificationSettings, (newVal) => {
  localStorage.setItem('notification_settings', JSON.stringify(newVal))
}, { deep: true })
</script>

<style lang="scss">
.settings-view {
  min-height: 100vh;
  background: #f5f7fa;
  padding-bottom: 100px;

  .settings-container {
    padding: 16px;
    max-width: 600px;
    margin: 0 auto;
  }

  .setting-card {
    margin-bottom: 12px;
    border-radius: 12px;
    border: none;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

    :deep(.el-card__header) {
      padding: 16px;
      border-bottom: 1px solid #f3f4f6;

      .card-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
        font-weight: 600;
        color: #1f2937;
      }
    }

    :deep(.el-card__body) {
      padding: 0;
    }

    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid #f3f4f6;

      &:last-child {
        border-bottom: none;
      }

      &.clickable {
        cursor: pointer;

        &:active {
          background: #f9fafb;
        }
      }

      .setting-label {
        font-size: 15px;
        color: #374151;
      }

      .setting-value {
        font-size: 14px;
        color: #9ca3af;
      }

      .setting-arrow :deep(.el-icon) {
        color: #9ca3af;
      }
    }

    .theme-options {
      display: flex;
      gap: 12px;
      padding: 16px;

      .theme-option {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 12px;
        border-radius: 8px;
        background: #f9fafb;
        border: 2px solid transparent;
        transition: all 0.2s ease;

        &.active {
          border-color: #ff6b35;
          background: rgba(255, 107, 53, 0.1);
        }

        .theme-preview {
          width: 48px;
          height: 32px;
          border-radius: 6px;
          margin-bottom: 8px;

          &.theme-light {
            background: linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%);
            border: 1px solid #e5e7eb;
          }

          &.theme-dark {
            background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
            border: 1px solid #4b5563;
          }

          &.theme-auto {
            background: linear-gradient(135deg, #f5f5f5 0%, #1a1a1a 100%);
            border: 1px solid #e5e7eb;
          }
        }

        span {
          font-size: 12px;
          color: #374151;
        }
      }
    }
  }

  .logout-card {
    :deep(.el-card__body) {
      padding: 0;
    }

    .logout-btn {
      width: 100%;
      height: 56px;
      font-size: 16px;
      border-radius: 12px;
    }
  }
}
</style>