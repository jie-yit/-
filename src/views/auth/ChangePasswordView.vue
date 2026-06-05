<template>
  <div class="change-password-view">
    <Header title="修改密码" />

    <div class="change-content">
      <form @submit.prevent="handleSubmit" class="change-form">
        <FormInput
          v-model="form.oldPassword"
          type="password"
          label="原密码"
          placeholder="请输入原密码"
          prefix-icon="🔐"
          :error="errors.oldPassword"
        />

        <FormInput
          v-model="form.newPassword"
          type="password"
          label="新密码"
          placeholder="请输入新密码"
          prefix-icon="🔑"
          :error="errors.newPassword"
          :help-text="passwordStrengthText"
        />

        <FormInput
          v-model="form.confirmPassword"
          type="password"
          label="确认密码"
          placeholder="请再次输入新密码"
          prefix-icon="🔑"
          :error="errors.confirmPassword"
        />

        <Button 
          type="submit" 
          variant="primary" 
          block 
          :loading="loading"
          text="确认修改"
        />
      </form>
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
import { validatePassword } from '@/utils/validation'
import Header from '@/components/Header.vue'
import FormInput from '@/components/FormInput.vue'
import Button from '@/components/Button.vue'
import Toast from '@/components/Toast.vue'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const errors = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const loading = ref(false)
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')
const passwordStrength = ref(0)

const passwordStrengthText = computed(() => {
  if (!form.newPassword) return ''
  const result = validatePassword(form.newPassword)
  passwordStrength.value = result.strength
  return result.message
})

const validateForm = () => {
  let isValid = true

  if (!form.oldPassword) {
    errors.oldPassword = '请输入原密码'
    isValid = false
  } else {
    errors.oldPassword = ''
  }

  if (!form.newPassword) {
    errors.newPassword = '请输入新密码'
    isValid = false
  } else if (form.newPassword.length < 6) {
    errors.newPassword = '密码至少需要6个字符'
    isValid = false
  } else if (passwordStrength.value < 2) {
    errors.newPassword = '密码强度不足，请增加复杂度'
    isValid = false
  } else {
    errors.newPassword = ''
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = '请确认密码'
    isValid = false
  } else if (form.confirmPassword !== form.newPassword) {
    errors.confirmPassword = '两次输入的密码不一致'
    isValid = false
  } else {
    errors.confirmPassword = ''
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return

  loading.value = true

  try {
    await userStore.changePassword(form.oldPassword, form.newPassword)

    toastMessage.value = '密码修改成功，请重新登录'
    toastType.value = 'success'
    showToast.value = true

    setTimeout(() => {
      userStore.logout()
      router.push({ name: 'Login' })
    }, 2000)
  } catch (error) {
    errors.oldPassword = error.message
    toastMessage.value = error.message
    toastType.value = 'error'
    showToast.value = true
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss">
@import "@/styles/variables.scss";
.change-password-view {
  min-height: 100vh;
  background: $bg-color;
  padding-bottom: 30px;

  .change-content {
    padding: $spacing-lg;
  }

  .change-form {
    background: $bg-white;
    border-radius: $radius-lg;
    padding: $spacing-lg;
  }
}
</style>