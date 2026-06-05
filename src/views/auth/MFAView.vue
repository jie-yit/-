<template>
  <div class="mfa-view">
    <div class="mfa-container">
      <div class="mfa-header">
        <div class="mfa-icon">🔐</div>
        <h1 class="mfa-title">多因素认证</h1>
        <p class="mfa-subtitle">为了您的账户安全，请完成身份验证</p>
      </div>

      <div class="mfa-methods">
        <div 
          v-for="method in methods" 
          :key="method.id"
          class="method-card"
          :class="{ active: selectedMethod === method.id }"
          @click="selectedMethod = method.id"
        >
          <span class="method-icon">{{ method.icon }}</span>
          <div class="method-info">
            <h3>{{ method.name }}</h3>
            <p>{{ method.desc }}</p>
          </div>
          <span class="method-check">{{ selectedMethod === method.id ? '✓' : '' }}</span>
        </div>
      </div>

      <div v-if="selectedMethod === 'sms'" class="mfa-form">
        <div class="phone-display">
          <span>发送验证码到</span>
          <span class="phone-number">{{ userPhone }}</span>
        </div>

        <div class="code-inputs">
          <input 
            v-for="(digit, index) in codeDigits" 
            :key="index"
            type="text"
            maxlength="1"
            :value="digit"
            @input="handleCodeInput($event, index)"
            @focus="focusedIndex = index"
            class="code-input"
            :class="{ focused: focusedIndex === index }"
          />
        </div>

        <div class="code-timer">
          <span v-if="countdown > 0">重新发送 ({{ countdown }}s)</span>
          <button v-else class="resend-link" @click="sendCode">重新发送验证码</button>
        </div>

        <Button 
          type="button" 
          variant="primary" 
          block 
          :loading="loading"
          :disabled="!isCodeComplete"
          text="验证"
          @click="verifyMFA"
        />
      </div>

      <div v-else-if="selectedMethod === 'recovery'" class="recovery-form">
        <p class="recovery-tip">请输入您的备用验证码</p>
        <FormInput
          v-model="recoveryCode"
          label="备用验证码"
          placeholder="请输入6位备用验证码"
          :error="errors.recoveryCode"
        />

        <Button 
          type="button" 
          variant="primary" 
          block 
          :loading="loading"
          text="验证"
          @click="verifyRecovery"
        />
      </div>

      <div class="mfa-footer">
        <button class="cancel-link" @click="handleCancel">取消</button>
      </div>
    </div>

    <Toast 
      v-model="showToast" 
      :message="toastMessage" 
      :type="toastType" 
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import FormInput from '@/components/FormInput.vue'
import Button from '@/components/Button.vue'
import Toast from '@/components/Toast.vue'

const router = useRouter()
const userStore = useUserStore()

const selectedMethod = ref('sms')
const codeDigits = ref(['', '', '', '', '', ''])
const focusedIndex = ref(0)
const recoveryCode = ref('')
const countdown = ref(0)
const loading = ref(false)
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

const errors = reactive({
  recoveryCode: ''
})

const methods = [
  { id: 'sms', name: '短信验证', desc: '发送验证码到您的手机', icon: '📱' },
  { id: 'recovery', name: '备用验证码', desc: '使用您的备用验证码', icon: '🔑' }
]

const userPhone = computed(() => {
  const phone = userStore.phone
  if (phone) {
    return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  }
  return '请先绑定手机'
})

const isCodeComplete = computed(() => {
  return codeDigits.value.every(d => d !== '')
})

const handleCodeInput = (e, index) => {
  const value = e.target.value.replace(/\D/g, '')
  codeDigits.value[index] = value

  if (value && index < 5) {
    focusedIndex.value = index + 1
  } else if (!value && index > 0) {
    focusedIndex.value = index - 1
  }
}

const sendCode = () => {
  if (!userStore.phone) {
    toastMessage.value = '请先绑定手机号'
    toastType.value = 'error'
    showToast.value = true
    return
  }

  loading.value = true

  setTimeout(() => {
    loading.value = false
    countdown.value = 60
    toastMessage.value = '验证码已发送'
    toastType.value = 'success'
    showToast.value = true

    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  }, 1000)
}

const verifyMFA = async () => {
  if (!isCodeComplete.value) return

  loading.value = true

  setTimeout(() => {
    loading.value = true
    toastMessage.value = '验证成功！'
    toastType.value = 'success'
    showToast.value = true

    setTimeout(() => {
      router.push({ name: 'Profile' })
    }, 1500)
  }, 1000)
}

const verifyRecovery = () => {
  if (!recoveryCode.value) {
    errors.recoveryCode = '请输入备用验证码'
    return
  }
  if (recoveryCode.value.length !== 6) {
    errors.recoveryCode = '请输入6位验证码'
    return
  }
  errors.recoveryCode = ''

  loading.value = true

  setTimeout(() => {
    loading.value = false
    toastMessage.value = '验证成功！'
    toastType.value = 'success'
    showToast.value = true

    setTimeout(() => {
      router.push({ name: 'Profile' })
    }, 1500)
  }, 1000)
}

const handleCancel = () => {
  router.back()
}

sendCode()
</script>

<style lang="scss">
.mfa-view {
  min-height: 100vh;
  background: $bg-color;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: $spacing-lg;
  padding-top: 40px;

  .mfa-container {
    width: 100%;
    max-width: 400px;
    background: $bg-white;
    border-radius: $radius-xl;
    padding: $spacing-xl;
    box-shadow: $shadow-lg;
  }

  .mfa-header {
    text-align: center;
    margin-bottom: $spacing-xl;

    .mfa-icon {
      font-size: 48px;
      margin-bottom: $spacing-md;
    }

    .mfa-title {
      font-size: 24px;
      font-weight: 700;
      color: $text-primary;
      margin-bottom: $spacing-sm;
    }

    .mfa-subtitle {
      font-size: $font-size-sm;
      color: $text-secondary;
    }
  }

  .mfa-methods {
    margin-bottom: $spacing-xl;

    .method-card {
      display: flex;
      align-items: center;
      gap: $spacing-md;
      padding: $spacing-md;
      border: 2px solid $border-color;
      border-radius: $radius-lg;
      margin-bottom: $spacing-sm;
      cursor: pointer;
      transition: all 0.2s ease;

      &:active, &.active {
        border-color: $primary-color;
        background: rgba($primary-color, 0.05);
      }

      .method-icon {
        font-size: 24px;
      }

      .method-info {
        flex: 1;

        h3 {
          font-size: $font-size-base;
          font-weight: 600;
          color: $text-primary;
          margin-bottom: 2px;
        }

        p {
          font-size: $font-size-sm;
          color: $text-secondary;
        }
      }

      .method-check {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid $border-color;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: transparent;
        transition: all 0.2s ease;

        .active & {
          background: $primary-color;
          border-color: $primary-color;
          color: white;
        }
      }
    }
  }

  .phone-display {
    text-align: center;
    margin-bottom: $spacing-lg;
    font-size: $font-size-sm;
    color: $text-secondary;

    .phone-number {
      color: $primary-color;
      font-weight: 600;
      margin-left: $spacing-xs;
    }
  }

  .code-inputs {
    display: flex;
    justify-content: center;
    gap: $spacing-sm;
    margin-bottom: $spacing-lg;

    .code-input {
      width: 44px;
      height: 44px;
      text-align: center;
      font-size: 20px;
      font-weight: 600;
      border: 2px solid $border-color;
      border-radius: $radius-md;
      outline: none;
      transition: all 0.2s ease;

      &.focused {
        border-color: $primary-color;
      }
    }
  }

  .code-timer {
    text-align: center;
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-bottom: $spacing-lg;

    .resend-link {
      color: $primary-color;
      background: transparent;
      border: none;
      cursor: pointer;
    }
  }

  .recovery-tip {
    text-align: center;
    font-size: $font-size-sm;
    color: $text-secondary;
    margin-bottom: $spacing-lg;
  }

  .mfa-footer {
    margin-top: $spacing-xl;
    text-align: center;

    .cancel-link {
      font-size: $font-size-sm;
      color: $text-secondary;
      background: transparent;
      border: none;
      cursor: pointer;
    }
  }
}
</style>
