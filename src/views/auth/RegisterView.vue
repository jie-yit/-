<template>
  <div class="register-view">
    <div class="register-container">
      <div class="register-header">
        <div class="logo-wrapper">
          <el-icon class="logo-icon" size="48" color="#67c23a">
            <User />
          </el-icon>
          <h1 class="register-title">创建账户</h1>
        </div>
        <p class="register-subtitle">开启您的购物之旅</p>
      </div>

      <el-form @submit.prevent="handleSubmit" class="register-form" :model="form">
        <el-form-item>
          <el-input
            v-model="form.username"
            placeholder="请输入用户名（3-16位字母数字下划线）"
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
            v-model="form.email"
            placeholder="请输入邮箱地址"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Message /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
        </el-form-item>

        <el-form-item>
          <el-input
            v-model="form.phone"
            placeholder="请输入手机号（选填）"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Phone /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.phone" class="error-text">{{ errors.phone }}</span>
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
          <div v-if="form.password" class="password-strength">
            <div class="strength-bar">
              <span 
                v-for="i in 4" 
                :key="i" 
                :class="['strength-segment', i <= passwordStrength ? 'active' : '']"
                :style="{ background: getStrengthColor(i) }"
              ></span>
            </div>
            <span class="strength-text" :style="{ color: getStrengthTextColor() }">
              {{ passwordStrengthText }}
            </span>
          </div>
          <span v-if="errors.password" class="error-text">{{ errors.password }}</span>
        </el-form-item>

        <el-form-item>
          <el-input
            v-model="form.confirmPassword"
            type="password"
            placeholder="请再次输入密码"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Lock /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.confirmPassword" class="error-text">{{ errors.confirmPassword }}</span>
        </el-form-item>

        <el-form-item class="agree-item">
          <el-checkbox v-model="form.agree" size="small">
            我已阅读并同意
            <a href="#" class="agreement-link">用户协议</a>
            和
            <a href="#" class="agreement-link">隐私政策</a>
          </el-checkbox>
          <span v-if="errors.agree" class="error-text">{{ errors.agree }}</span>
        </el-form-item>

        <el-button 
          type="primary" 
          size="large" 
          class="register-btn"
          :loading="loading"
          @click="handleSubmit"
        >
          注 册
        </el-button>
      </el-form>

      <div class="register-footer">
        <p>已有账户？</p>
        <a href="#" class="login-link" @click.prevent="goToLogin">立即登录</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { validateEmail, validatePhone, validateUsername, validatePassword } from '@/utils/validation'
import { User, Lock, Message, Phone } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  agree: false
})

const errors = reactive({
  username: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  agree: ''
})

const loading = ref(false)
const passwordStrength = ref(0)

const passwordStrengthText = computed(() => {
  if (!form.password) return ''
  const result = validatePassword(form.password)
  passwordStrength.value = result.strength
  return result.message
})

const getStrengthColor = (level) => {
  if (level <= passwordStrength.value) {
    if (passwordStrength.value <= 1) return '#f56c6c'
    if (passwordStrength.value === 2) return '#e6a23c'
    return '#67c23a'
  }
  return '#e5e7eb'
}

const getStrengthTextColor = () => {
  if (passwordStrength.value <= 1) return '#f56c6c'
  if (passwordStrength.value === 2) return '#e6a23c'
  return '#67c23a'
}

const validateForm = () => {
  let isValid = true

  if (!form.username.trim()) {
    errors.username = '请输入用户名'
    isValid = false
  } else if (!validateUsername(form.username)) {
    errors.username = '用户名只能包含字母、数字和下划线，3-16位'
    isValid = false
  } else {
    errors.username = ''
  }

  if (!form.email.trim()) {
    errors.email = '请输入邮箱'
    isValid = false
  } else if (!validateEmail(form.email)) {
    errors.email = '请输入有效的邮箱地址'
    isValid = false
  } else {
    errors.email = ''
  }

  if (form.phone && !validatePhone(form.phone)) {
    errors.phone = '请输入有效的手机号'
    isValid = false
  } else {
    errors.phone = ''
  }

  if (!form.password) {
    errors.password = '请输入密码'
    isValid = false
  } else if (form.password.length < 6) {
    errors.password = '密码至少需要6个字符'
    isValid = false
  } else if (passwordStrength.value < 2) {
    errors.password = '密码强度不足，请增加复杂度'
    isValid = false
  } else {
    errors.password = ''
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = '请确认密码'
    isValid = false
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = '两次输入的密码不一致'
    isValid = false
  } else {
    errors.confirmPassword = ''
  }

  if (!form.agree) {
    errors.agree = '请同意用户协议和隐私政策'
    isValid = false
  } else {
    errors.agree = ''
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return

  loading.value = true

  try {
    await userStore.register({
      username: form.username.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      password: form.password
    })

    ElMessage.success('注册成功！请登录')

    setTimeout(() => {
      router.push({ name: 'Login' })
    }, 1500)
  } catch (error) {
    ElMessage.error(error.message)
  } finally {
    loading.value = false
  }
}

const goToLogin = () => {
  router.push({ name: 'Login' })
}
</script>

<style lang="scss" scoped>
.register-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 20px;
  padding-top: 30px;
}

.register-container {
  width: 100%;
  max-width: 420px;
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.register-header {
  text-align: center;
  margin-bottom: 32px;

  .logo-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .logo-icon {
    background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
    border-radius: 12px;
    padding: 12px;
  }

  .register-title {
    font-size: 28px;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
  }

  .register-subtitle {
    font-size: 14px;
    color: #6b7280;
    margin-top: 8px;
  }
}

.register-form {
  .password-strength {
    margin-top: 8px;
    .strength-bar {
      display: flex;
      gap: 4px;
      margin-bottom: 4px;
      .strength-segment {
        flex: 1;
        height: 4px;
        border-radius: 2px;
        transition: all 0.3s;
      }
    }
    .strength-text {
      font-size: 12px;
    }
  }

  .agree-item {
    margin-bottom: 20px;
    .agreement-link {
      color: #409EFF;
      text-decoration: none;
    }
  }

  .register-btn {
    width: 100%;
    height: 48px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 8px;
  }
}

.register-footer {
  text-align: center;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;

  p {
    font-size: 14px;
    color: #6b7280;
    margin: 0 0 12px 0;
  }

  .login-link {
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