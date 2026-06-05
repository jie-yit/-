<template>
  <div class="login-view">
    <div class="login-container">
      <div class="login-header">
        <div class="logo-wrapper">
          <el-icon class="logo-icon" size="48" color="#409EFF">
            <ShoppingCart />
          </el-icon>
          <h1 class="login-title">欢迎回来</h1>
        </div>
        <p class="login-subtitle">登录您的账户，继续购物之旅</p>
      </div>

      <el-form @submit.prevent="handleSubmit" class="login-form" :model="form">
        <el-form-item>
          <el-input
            v-model="form.username"
            placeholder="请输入用户名、邮箱或手机号"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><User /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.username" class="error-text">{{ errors.username }}</span>
        </el-form-item>

        <el-form-item>
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Lock /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.password" class="error-text">{{ errors.password }}</span>
        </el-form-item>

        <div class="form-row">
          <el-checkbox v-model="form.rememberMe" size="small">记住我</el-checkbox>
          <a href="#" class="forgot-link" @click.prevent="goToForgotPassword">忘记密码？</a>
        </div>

        <el-button 
          type="primary" 
          size="large" 
          class="login-btn"
          :loading="loading"
          @click="handleSubmit"
        >
          登 录
        </el-button>
      </el-form>

      <div class="login-footer">
        <p>还没有账户？</p>
        <a href="#" class="register-link" @click.prevent="goToRegister">立即注册</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, Lock, ShoppingCart } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: '',
  password: '',
  rememberMe: false
})

const errors = reactive({
  username: '',
  password: ''
})

const loading = ref(false)

const validateForm = () => {
  let isValid = true
  
  if (!form.username.trim()) {
    errors.username = '请输入用户名、邮箱或手机号'
    isValid = false
  } else {
    errors.username = ''
  }

  if (!form.password) {
    errors.password = '请输入密码'
    isValid = false
  } else if (form.password.length < 6) {
    errors.password = '密码至少需要6个字符'
    isValid = false
  } else {
    errors.password = ''
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return

  loading.value = true

  try {
    await userStore.login({
      username: form.username.trim(),
      password: form.password
    }, form.rememberMe)

    setTimeout(() => {
      const redirect = router.currentRoute.value.query.redirect || '/profile'
      router.push(redirect)
    }, 1500)
  } catch (error) {
    ElMessage.error(error.message)
  } finally {
    loading.value = false
  }
}

const goToForgotPassword = () => {
  router.push({ name: 'ForgotPassword' })
}

const goToRegister = () => {
  router.push({ name: 'Register' })
}
</script>

<style lang="scss" scoped>
.login-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-container {
  width: 100%;
  max-width: 420px;
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;

  .logo-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .logo-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 12px;
    padding: 12px;
  }

  .login-title {
    font-size: 28px;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
  }

  .login-subtitle {
    font-size: 14px;
    color: #6b7280;
    margin-top: 8px;
  }
}

.login-form {
  .form-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .forgot-link {
      font-size: 14px;
      color: #409EFF;
      text-decoration: none;
      transition: color 0.2s;

      &:hover {
        color: #66b1ff;
      }
    }
  }

  .login-btn {
    width: 100%;
    height: 48px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 8px;
  }
}

.login-footer {
  text-align: center;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;

  p {
    font-size: 14px;
    color: #6b7280;
    margin: 0 0 12px 0;
  }

  .register-link {
    font-size: 15px;
    color: #409EFF;
    font-weight: 500;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: #66b1ff;
    }
  }
}

.error-text {
  font-size: 12px;
  color: #f56c6c;
  display: block;
  margin-top: 4px;
}

.input-icon {
  color: #9ca3af;
}
</style>