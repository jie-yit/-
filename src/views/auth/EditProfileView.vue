<template>
  <div class="edit-profile-view">
    <Header title="编辑资料" />

    <div class="edit-content">
      <div class="avatar-section">
        <div class="avatar-wrapper">
          <img :src="form.avatar" :alt="form.username" class="avatar" />
          <button class="change-avatar-btn">
            <span class="camera-icon">📷</span>
          </button>
        </div>
        <p class="avatar-tip">点击更换头像</p>
      </div>

      <form @submit.prevent="handleSubmit" class="edit-form">
        <FormInput
          v-model="form.username"
          label="用户名"
          placeholder="请输入用户名"
          prefix-icon="👤"
          :error="errors.username"
        />

        <FormInput
          v-model="form.email"
          label="邮箱"
          placeholder="请输入邮箱地址"
          prefix-icon="📧"
          :error="errors.email"
          readonly
        />

        <FormInput
          v-model="form.phone"
          label="手机号"
          placeholder="请输入手机号"
          prefix-icon="📱"
          :error="errors.phone"
        />

        <div class="form-item">
          <label class="form-label">性别</label>
          <div class="gender-options">
            <button 
              type="button"
              class="gender-btn"
              :class="{ active: form.gender === 'male' }"
              @click="form.gender = 'male'"
            >
              <span class="gender-icon">👨</span>
              <span>男</span>
            </button>
            <button 
              type="button"
              class="gender-btn"
              :class="{ active: form.gender === 'female' }"
              @click="form.gender = 'female'"
            >
              <span class="gender-icon">👩</span>
              <span>女</span>
            </button>
            <button 
              type="button"
              class="gender-btn"
              :class="{ active: form.gender === '' }"
              @click="form.gender = ''"
            >
              <span class="gender-icon">⚧️</span>
              <span>保密</span>
            </button>
          </div>
        </div>

        <FormInput
          v-model="form.bio"
          label="个人简介"
          placeholder="简单介绍一下自己..."
          prefix-icon="📝"
          textarea
          rows="3"
        />

        <Button 
          type="submit" 
          variant="primary" 
          block 
          :loading="loading"
          text="保存更改"
        />
      </form>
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
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { validateEmail, validatePhone, validateUsername } from '@/utils/validation'
import Header from '@/components/Header.vue'
import BottomNav from '@/components/BottomNav.vue'
import FormInput from '@/components/FormInput.vue'
import Button from '@/components/Button.vue'
import Toast from '@/components/Toast.vue'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: '',
  email: '',
  phone: '',
  gender: '',
  bio: '',
  avatar: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=professional%20user%20avatar%20portrait%20friendly%20face&image_size=square'
})

const errors = reactive({
  username: '',
  email: '',
  phone: ''
})

const loading = ref(false)
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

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

  if (form.phone && !validatePhone(form.phone)) {
    errors.phone = '请输入有效的手机号'
    isValid = false
  } else {
    errors.phone = ''
  }

  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return

  loading.value = true

  try {
    await userStore.updateProfile({
      username: form.username.trim(),
      phone: form.phone.trim() || undefined,
      gender: form.gender || undefined,
      bio: form.bio.trim() || undefined,
      avatar: form.avatar
    })

    toastMessage.value = '资料更新成功'
    toastType.value = 'success'
    showToast.value = true

    setTimeout(() => {
      router.push({ name: 'Profile' })
    }, 1500)
  } catch (error) {
    toastMessage.value = error.message
    toastType.value = 'error'
    showToast.value = true
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  const userInfo = userStore.userInfo
  form.username = userInfo.username || ''
  form.email = userInfo.email || ''
  form.phone = userInfo.phone || ''
  form.gender = userInfo.gender || ''
  form.bio = userInfo.bio || ''
  form.avatar = userInfo.avatar || form.avatar
})
</script>

<style lang="scss">
@import "@/styles/variables.scss";
.edit-profile-view {
  min-height: 100vh;
  background: $bg-color;
  padding-bottom: 80px;

  .edit-content {
    padding: $spacing-lg;
  }

  .avatar-section {
    text-align: center;
    margin-bottom: $spacing-xl;

    .avatar-wrapper {
      position: relative;
      display: inline-block;

      .avatar {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        border: 4px solid $border-light;
        object-fit: cover;
      }

      .change-avatar-btn {
        position: absolute;
        bottom: 0;
        right: 0;
        width: 36px;
        height: 36px;
        background: $primary-color;
        border-radius: 50%;
        border: 3px solid white;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: $shadow-sm;
        transition: all 0.2s ease;

        &:hover {
          transform: scale(1.1);
        }

        .camera-icon {
          font-size: 16px;
        }
      }
    }

    .avatar-tip {
      font-size: $font-size-sm;
      color: $text-secondary;
      margin-top: $spacing-sm;
    }
  }

  .edit-form {
    background: $bg-white;
    border-radius: $radius-lg;
    padding: $spacing-lg;

    .form-item {
      margin-bottom: $spacing-lg;

      .form-label {
        display: block;
        font-size: $font-size-sm;
        font-weight: 500;
        color: $text-primary;
        margin-bottom: $spacing-sm;
      }
    }

    .gender-options {
      display: flex;
      gap: $spacing-md;

      .gender-btn {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: $spacing-xs;
        padding: $spacing-md;
        background: $bg-gray;
        border: 2px solid transparent;
        border-radius: $radius-md;
        cursor: pointer;
        transition: all 0.2s ease;

        &.active {
          background: rgba($primary-color, 0.05);
          border-color: $primary-color;
        }

        .gender-icon {
          font-size: 28px;
        }

        span:last-child {
          font-size: $font-size-sm;
          color: $text-primary;
        }
      }
    }
  }
}
</style>