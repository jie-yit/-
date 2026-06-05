<template>
  <div class="welcome-page">
    <DynamicBackground pageName="welcome" />
    <el-card class="welcome-card">
      <div class="welcome-content">
        <el-icon class="success-icon" size="60" color="#409eff">
          <CircleCheckFilled />
        </el-icon>
        <h2>欢迎回来，{{ username }}！</h2>
        <p class="welcome-message">您已成功登录系统</p>
        <div class="action-buttons">
          <el-button type="primary" @click="handleLogout" class="logout-btn">
            退出登录
          </el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user.js'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import DynamicBackground from '@/components/DynamicBackground.vue'
import { CircleCheckFilled } from '@element-plus/icons-vue'

export default {
  name: 'WelcomeView',
  components: {
    DynamicBackground,
    CircleCheckFilled
  },
  setup() {
    const userStore = useUserStore()
    const router = useRouter()
    
    // 从store获取用户名
    const username = computed(() => userStore.username)
    
    // 检查用户是否已登录，如果没有则重定向到登录页
    onMounted(() => {
      if (!userStore.isAuthenticated) {
        router.push('/login')
      }
    })
    
    const handleLogout = () => {
      // 显示退出登录确认对话框
      ElMessageBox.confirm(
        '确定要退出登录吗？',
        '退出登录',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          center: true
        }
      ).then(() => {
        // 用户确认退出
        userStore.logout()
        ElMessage.success('已退出登录')
        router.push('/login')
      }).catch(() => {
        // 用户取消退出
        ElMessage.info('已取消退出')
      })
    }
    
    return {
      username,
      handleLogout
    }
  }
}
</script>

<style scoped>
.welcome-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  position: relative;
}

.welcome-card {
  width: 100%;
  max-width: 500px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  text-align: center;
  padding: 40px;
}

.welcome-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.success-icon {
  color: #67c23a;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

.welcome-card h2 {
  margin: 0;
  color: #333;
  font-weight: 600;
  font-size: 28px;
  letter-spacing: 1px;
}

.welcome-message {
  color: #666;
  font-size: 16px;
  margin: 0;
}

.action-buttons {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.logout-btn {
  width: 160px;
  height: 48px;
  font-weight: 600;
  font-size: 16px;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .welcome-card {
    max-width: 95vw;
    padding: 30px 20px;
  }
  
  .welcome-card h2 {
    font-size: 24px;
  }
  
  .logout-btn {
    width: 100%;
  }
}
</style>