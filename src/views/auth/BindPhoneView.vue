<template>
  <div class="bind-phone-view">
    <Header title="绑定手机" />

    <div class="bind-content">
      <div v-if="step === 1" class="bind-form">
        <div class="form-tip">
          <p>绑定手机号后，可用于:</p>
          <ul>
            <li>📱 短信验证码登录</li>
            <li>🔐 找回密码</li>
            <li>📧 接收订单通知</li>
          </ul>
        </div>

        <FormInput
          v-model="form.phone"
          label="手机号"
          placeholder="请输入手机号"
          prefix-icon="📱"
          :error="errors.phone"
        />

        <Button 
          type="button" 
          variant="primary" 
          block 
          :loading="loading"
          text="获取验证码"
          @click="sendCode"
        />
      </div>

      <div v-else-if="step === 2" class="bind-form">
        <div class="phone-display">
          <span>验证码已发送到</span>
          <span class="phone-number">{{ maskedPhone }}</span>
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
          text="确认绑定"
          @click="verifyCode"
        />
      </div>

      <div v-else-if="step === 3" class="success-container">
        <div class="success-icon">✓</div>
        <h2 class="success-title">绑定成功</h2>
        <p class="success-desc">您的手机号已成功绑定</p>
        <Button 
          type="button" 
          variant="primary" 
          block 
          text="返回账户安全"
          @click="goBack"
        />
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
import { validatePhone } from '@/utils/validation'
import Header from '@/components/Header.vue'
import FormInput from '@/components/FormInput.vue'
import Button from '@/components/Button.vue'
import Toast from '@/components/Toast.vue'

const router = useRouter()
const userStore = useUserStore()

const step = ref(1)
const form = reactive({
  phone: '',
  code: ''
})
const codeDigits = ref(['', '', '', '', '', ''])
const focusedIndex = ref(0)
const countdown = ref(0)
const loading = ref(false)
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

const errors = reactive({
  phone: ''
})

const maskedPhone = computed(() => {
  if (form.phone) {
    return form.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  }
  return ''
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

const sendCode = async () => {
  if (!form.phone) {
    errors.phone = '请输入手机号'
    return
  }
  if (!validatePhone(form.phone)) {
    errors.phone = '请输入有效的手机号'
    return
  }
  errors.phone = ''

  loading.value = true

  setTimeout(() => {
    loading.value = false
    countdown.value = 60
    step.value = 2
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

const verifyCode = async () => {
  if (!isCodeComplete.value) return

  loading.value = true

  setTimeout(() => {
    loading.value = false
    userStore.bindPhone(form.phone)
    step.value = 3
  }, 1000)
}

const goBack = () => {
  router.push({ name: 'AccountSecurity' })
}
</script>

<style lang="scss">
@import "@/styles/variables.scss";
.bind-phone-view {
  min-height: 100vh;
  background: $bg-color;
  padding-bottom: 30px;

  .bind-content {
    padding: $spacing-lg;
  }

  .form-tip {
    background: rgba($primary-color, 0.05);
    border-radius: $radius-md;
    padding: $spacing-md;
    margin-bottom: $spacing-lg;

    p {
      font-size: $font-size-sm;
      color: $text-secondary;
      margin-bottom: $spacing-sm;
    }

    ul {
      margin: 0;
      padding-left: $spacing-md;

      li {
        font-size: $font-size-sm;
        color: $text-primary;
        margin-bottom: 4px;
      }
    }
  }

  .bind-form {
    background: $bg-white;
    border-radius: $radius-lg;
    padding: $spacing-lg;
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

  .success-container {
    background: $bg-white;
    border-radius: $radius-lg;
    padding: $spacing-xl;
    text-align: center;

    .success-icon {
      width: 80px;
      height: 80px;
      background: $success-color;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40px;
      margin: 0 auto $spacing-lg;
    }

    .success-title {
      font-size: 20px;
      font-weight: 600;
      color: $text-primary;
      margin-bottom: $spacing-sm;
    }

    .success-desc {
      font-size: $font-size-sm;
      color: $text-secondary;
      margin-bottom: $spacing-xl;
    }
  }
}
</style>