<template>
  <div class="forgot-password-view">
    <div class="forgot-container">
      <div class="forgot-header">
        <div class="logo-wrapper">
          <el-icon class="logo-icon" size="48" color="#e6a23c">
            <Key />
          </el-icon>
          <h1 class="forgot-title">找回密码</h1>
        </div>
        <p class="forgot-subtitle">请输入您的邮箱，我们将发送验证码到您的邮箱</p>
      </div>

      <div v-if="step === 1" class="forgot-form">
        <el-form-item>
          <el-input
            v-model="form.email"
            placeholder="请输入注册时的邮箱"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Message /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
        </el-form-item>

        <el-button 
          type="primary" 
          size="large" 
          class="submit-btn"
          :loading="loading"
          @click="sendVerificationCode"
        >
          发送验证码
        </el-button>

        <div class="form-footer">
          <a href="#" class="back-link" @click.prevent="goToLogin">返回登录</a>
        </div>
      </div>

      <div v-else-if="step === 2" class="forgot-form">
        <div class="step-indicator">
          <span class="step-item completed">
            <el-icon><Check /></el-icon>
          </span>
          <span class="step-line"></span>
          <span class="step-item active">
            <el-icon><Key /></el-icon>
          </span>
          <span class="step-line"></span>
          <span class="step-item">
            <el-icon><Lock /></el-icon>
          </span>
        </div>

        <p class="code-tip">验证码已发送到 {{ form.email }}</p>

        <el-form-item>
          <el-input
            v-model="form.code"
            placeholder="请输入6位验证码"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Unlock /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.code" class="error-text">{{ errors.code }}</span>
        </el-form-item>

        <div class="code-timer">
          <span v-if="countdown > 0">重新发送 ({{ countdown }}s)</span>
          <a href="#" v-else class="resend-link" @click.prevent="sendVerificationCode">重新发送验证码</a>
        </div>

        <el-button 
          type="primary" 
          size="large" 
          class="submit-btn"
          :loading="loading"
          @click="verifyCode"
        >
          下一步
        </el-button>

        <div class="form-footer">
          <a href="#" class="back-link" @click.prevent="step = 1">上一步</a>
        </div>
      </div>

      <div v-else-if="step === 3" class="forgot-form">
        <div class="step-indicator">
          <span class="step-item completed">
            <el-icon><Check /></el-icon>
          </span>
          <span class="step-line"></span>
          <span class="step-item completed">
            <el-icon><Check /></el-icon>
          </span>
          <span class="step-line"></span>
          <span class="step-item active">
            <el-icon><Lock /></el-icon>
          </span>
        </div>

        <el-form-item>
          <el-input
            v-model="form.newPassword"
            type="password"
            placeholder="请输入新密码"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Lock /></el-icon>
            </template>
          </el-input>
          <div v-if="form.newPassword" class="password-strength">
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
          <span v-if="errors.newPassword" class="error-text">{{ errors.newPassword }}</span>
        </el-form-item>

        <el-form-item>
          <el-input
            v-model="form.confirmPassword"
            type="password"
            placeholder="请再次输入新密码"
            size="large"
            :validate-event="false"
          >
            <template #prefix>
              <el-icon class="input-icon"><Lock /></el-icon>
            </template>
          </el-input>
          <span v-if="errors.confirmPassword" class="error-text">{{ errors.confirmPassword }}</span>
        </el-form-item>

        <el-button 
          type="primary" 
          size="large" 
          class="submit-btn"
          :loading="loading"
          @click="resetPassword"
        >
          重置密码
        </el-button>
      </div>

      <div v-else-if="step === 4" class="success-container">
        <div class="success-icon">
          <el-icon size="48" color="#67c23a"><CircleCheck /></el-icon>
        </div>
        <h2 class="success-title">密码重置成功</h2>
        <p class="success-desc">您的密码已成功重置，请使用新密码登录</p>
        <el-button 
          type="primary" 
          size="large" 
          class="submit-btn"
          @click="goToLogin"
        >
          返回登录
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { validateEmail, validatePassword } from '@/utils/validation'
import { Key, Message, Unlock, Lock, Check, CircleCheck } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const step = ref(1)
const form = reactive({
  email: '',
  code: '',
  newPassword: '',
  confirmPassword: ''
})

const errors = reactive({
  email: '',
  code: '',
  newPassword: '',
  confirmPassword: ''
})

const loading = ref(false)
const countdown = ref(0)
const passwordStrength = ref(0)

const passwordStrengthText = computed(() => {
  if (!form.newPassword) return ''
  const result = validatePassword(form.newPassword)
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

const sendVerificationCode = async () => {
  if (!form.email.trim()) {
    errors.email = '请输入邮箱'
    return
  }
  if (!validateEmail(form.email)) {
    errors.email = '请输入有效的邮箱地址'
    return
  }
  errors.email = ''

  const users = userStore.getAllUsers()
  const user = users.find(u => u.email === form.email)
  
  if (!user) {
    ElMessage.error('该邮箱未注册')
    return
  }

  loading.value = true
  
  setTimeout(() => {
    loading.value = false
    countdown.value = 60
    ElMessage.success('验证码已发送到您的邮箱')

    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  }, 1000)
}

const verifyCode = () => {
  if (!form.code) {
    errors.code = '请输入验证码'
    return
  }
  if (form.code.length !== 6) {
    errors.code = '请输入6位验证码'
    return
  }
  errors.code = ''

  step.value = 3
}

const resetPassword = async () => {
  if (!form.newPassword) {
    errors.newPassword = '请输入新密码'
    return
  }
  if (form.newPassword.length < 6) {
    errors.newPassword = '密码至少需要6个字符'
    return
  }
  if (passwordStrength.value < 2) {
    errors.newPassword = '密码强度不足，请增加复杂度'
    return
  }
  errors.newPassword = ''

  if (!form.confirmPassword) {
    errors.confirmPassword = '请确认密码'
    return
  }
  if (form.confirmPassword !== form.newPassword) {
    errors.confirmPassword = '两次输入的密码不一致'
    return
  }
  errors.confirmPassword = ''

  loading.value = true

  setTimeout(() => {
    loading.value = false
    step.value = 4
  }, 1000)
}

const goToLogin = () => {
  router.push({ name: 'Login' })
}
</script>

<style lang="scss" scoped>
.forgot-password-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 20px;
  padding-top: 30px;
}

.forgot-container {
  width: 100%;
  max-width: 420px;
  background: #ffffff;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.forgot-header {
  text-align: center;
  margin-bottom: 32px;

  .logo-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .logo-icon {
    background: linear-gradient(135deg, #e6a23c 0%, #f0c78a 100%);
    border-radius: 12px;
    padding: 12px;
  }

  .forgot-title {
    font-size: 28px;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
  }

  .forgot-subtitle {
    font-size: 14px;
    color: #6b7280;
    margin-top: 8px;
  }
}

.step-indicator {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;

  .step-item {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;

    &.active {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    &.completed {
      background: #67c23a;
      color: white;
    }
  }

  .step-line {
    width: 40px;
    height: 2px;
    background: #e5e7eb;
  }
}

.code-tip {
  text-align: center;
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 24px;
}

.code-timer {
  text-align: center;
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 20px;

  .resend-link {
    color: #409EFF;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: #66b1ff;
    }
  }
}

.forgot-form {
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

  .submit-btn {
    width: 100%;
    height: 48px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 8px;
  }
}

.success-container {
  text-align: center;

  .success-icon {
    margin-bottom: 20px;
  }

  .success-title {
    font-size: 24px;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 12px;
  }

  .success-desc {
    font-size: 14px;
    color: #6b7280;
    margin-bottom: 32px;
  }

  .submit-btn {
    width: 100%;
    height: 48px;
    font-size: 16px;
    font-weight: 600;
    border-radius: 8px;
  }
}

.form-footer {
  margin-top: 16px;
  text-align: center;

  .back-link {
    font-size: 14px;
    color: #6b7280;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: #4b5563;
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