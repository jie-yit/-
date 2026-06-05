<template>
  <div class="login-page">
    <DynamicBackground pageName="login" />
    <!-- 
    <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:linear-gradient(135deg,#fa709a,#fee140);z-index:-1;"></div>
    -->
    <el-card class="form-card" :class="{ 'card-enter': cardEntered }">
      <h2>用户登录</h2>
      
      <!-- 社交登录选项 -->
      
      <!-- 删除: <div class="divider">
        <span>或使用账号密码登录</span>
      </div> -->
      
      <el-form 
        :model="loginForm" 
        :rules="loginRules" 
        ref="loginFormRef"
        @submit.prevent="handleLogin"
        label-position="top"
        class="animated-form"
      >
        <el-form-item label="用户名" prop="username">
          <el-input 
            v-model="loginForm.username" 
            placeholder="请输入用户名"
            @focus="onFocus('username')"
            @blur="onBlur('username')"
            :class="{ 'input-focused': focusedField === 'username' }"
            prefix-icon="User"
          />
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input 
            v-model="loginForm.password" 
            type="password"
            placeholder="请输入密码"
            show-password
            @focus="onFocus('password')"
            @blur="onBlur('password')"
            :class="{ 'input-focused': focusedField === 'password' }"
            prefix-icon="Lock"
          />
        </el-form-item>
        
        <div class="form-footer">
          <el-checkbox v-model="rememberMe">记住我</el-checkbox>
          <el-link type="primary" @click="handleForgotPassword">忘记密码？</el-link>
        </div>
        
        <el-button 
          type="primary" 
          native-type="submit" 
          :loading="loading"
          class="submit-btn animated-button"
          :class="{ 'button-loading': loading }"
        >
          {{ loading ? '登录中...' : '登录' }}
        </el-button>
      </el-form>
      
      <div class="switch-link">
        还没有账号？<router-link to="/" class="link-animated" @mouseenter="preloadRegisterPage">立即注册</router-link>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '@/stores/user.js'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import DynamicBackground from '@/components/DynamicBackground.vue'

export default {
  name: 'LoginView',
  components: {
    DynamicBackground
  },
  setup() {
    const userStore = useUserStore()
    const router = useRouter()
    const loginFormRef = ref(null)
    const loading = ref(false)
    const cardEntered = ref(false)
    const focusedField = ref('')
    const rememberMe = ref(false)
    
    const loginForm = reactive({
      username: '',
      password: ''
    })
    
    // 从localStorage读取已注册的用户名
    onMounted(() => {
      const savedUsername = localStorage.getItem('lastUsername')
      const savedRemember = localStorage.getItem('rememberMe')
      
      if (savedUsername) {
        loginForm.username = savedUsername
      }
      if (savedRemember === 'true') {
        rememberMe.value = true
      }
      
      // 卡片进入动画
      setTimeout(() => {
        cardEntered.value = true
      }, 100)
    })
    
    const onFocus = (field) => {
      focusedField.value = field
    }
    
    const onBlur = () => {
      focusedField.value = ''
    }
    
    const loginRules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
      ],
      password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
      ]
    }
    
    const handleLogin = async () => {
      if (!loginFormRef.value) return
      
      try {
        await loginFormRef.value.validate()
        loading.value = true
        
        // 模拟API调用延迟
        setTimeout(async () => {
          const result = await userStore.login(loginForm)
          if (result.success) {
            // 保存最后使用的用户名和记住我状态
            localStorage.setItem('lastUsername', loginForm.username)
            localStorage.setItem('rememberMe', rememberMe.value.toString())
            ElMessage.success('登录成功！')
            // 登录成功后跳转到欢迎页面
            router.push('/welcome')
          }
          loading.value = false
        }, 800)
      } catch (error) {
        ElMessage.error(error.message || '登录失败，请检查用户名和密码')
        loading.value = false
      }
    }
    
    const handleForgotPassword = () => {
      ElMessageBox.prompt('请输入您的邮箱地址', '找回密码', {
        confirmButtonText: '发送验证码',
        cancelButtonText: '取消',
        inputPattern: /\S+@\S+\.\S+/,
        inputErrorMessage: '请输入正确的邮箱格式'
      }).then(({ value }) => {
        ElMessage.success('验证码已发送到您的邮箱')
      }).catch(() => {
        // 用户取消
      })
    }
    
    // 预加载注册页面（当用户悬停在注册链接上时）
    const preloadRegisterPage = () => {
      import('../views/RegisterView.vue').then(() => {
        console.log('Register page preloaded')
      }).catch(err => {
        console.warn('Failed to preload register page:', err)
      })
    }
    
    return {
      loginForm,
      loginRules,
      loginFormRef,
      loading,
      handleLogin,
      cardEntered,
      focusedField,
      onFocus,
      onBlur,
      rememberMe,
      handleForgotPassword,
      preloadRegisterPage
    }
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  position: relative;
}

.form-card {
  width: 100%;
  max-width: 400px;
  background: var(--bg-card);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-color);
  box-shadow: 0 8px 32px var(--shadow-color);
  transform: translateY(0);
  opacity: 1;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.form-card.card-enter {
  transform: translateY(0);
  opacity: 1;
}

.form-card h2 {
  text-align: center;
  margin-bottom: 24px;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 28px;
  letter-spacing: 1px;
}

/* 社交登录样式 */

/* 分割线 */

/* 输入框聚焦效果 */
.el-input__wrapper.input-focused {
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.3) !important;
  transform: scale(1.02);
  transition: all 0.2s ease;
}

/* 表单底部 */
.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-size: 14px;
}

/* 表单动画 */
.animated-form .el-form-item {
  opacity: 0;
  transform: translateY(10px);
  animation: slideIn 0.4s forwards;
}

.animated-form .el-form-item:nth-child(1) {
  animation-delay: 0.1s;
}

.animated-form .el-form-item:nth-child(2) {
  animation-delay: 0.2s;
}

.animated-form .el-form-item:nth-child(3) {
  animation-delay: 0.3s;
}

.animated-form .form-footer {
  animation: slideIn 0.4s 0.3s forwards;
  opacity: 0;
}

.animated-form .submit-btn {
  animation: slideIn 0.4s 0.4s forwards;
  opacity: 0;
}

.animated-form .switch-link {
  animation: slideIn 0.4s 0.5s forwards;
}

@keyframes slideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.submit-btn {
  width: 100%;
  margin-top: 10px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
}

.submit-btn:hover:not(.button-loading) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.4);
}

.submit-btn.button-loading {
  transform: none;
  box-shadow: none;
}

.switch-link {
  text-align: center;
  margin-top: 24px;
}

.switch-link a {
  color: #409eff;
  text-decoration: none;
  font-weight: 500;
  position: relative;
  padding: 4px 0;
  transition: all 0.3s ease;
}

.switch-link a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #409eff;
  transition: width 0.3s ease;
}

.switch-link a:hover {
  color: #66b1ff;
}

.switch-link a:hover::after {
  width: 100%;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .form-card {
    max-width: 95vw;
    margin: 0 10px;
  }
  
  .login-page {
    padding: 10px;
  }
  
  .form-card h2 {
    font-size: 24px;
  }
  
  .submit-btn {
    height: 44px;
    font-size: 15px;
  }
}
</style>





