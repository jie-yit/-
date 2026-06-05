<template>
  <div class="register-page">
    <DynamicBackground pageName="register" />
    <!-- 
    <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:linear-gradient(135deg,#667eea,#764ba2);z-index:-1;"></div>
    -->
    <el-card class="form-card" :class="{ 'card-enter': cardEntered }">
      <h2>用户注册</h2>
      <el-form 
        :model="registerForm" 
        :rules="registerRules" 
        ref="registerFormRef"
        @submit.prevent="handleRegister"
        label-position="top"
        class="animated-form"
      >
        <el-form-item label="用户名" prop="username">
          <el-input 
            v-model="registerForm.username" 
            placeholder="请输入8位用户名"
            maxlength="8"
            @focus="onFocus('username')"
            @blur="onBlur('username')"
            :class="{ 'input-focused': focusedField === 'username' }"
          />
          <div class="rule-text">规则：首个字符必须是字母，共8位，包含大小写字母和数字</div>
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input 
            v-model="registerForm.password" 
            type="password"
            placeholder="请输入6位密码"
            maxlength="6"
            show-password
            @focus="onFocus('password')"
            @blur="onBlur('password')"
            :class="{ 'input-focused': focusedField === 'password' }"
          />
          <div class="rule-text">规则：6位，必须包含至少一个特殊字符</div>
        </el-form-item>
        
        <el-button 
          type="primary" 
          native-type="submit" 
          :loading="loading"
          class="submit-btn animated-button"
          :class="{ 'button-loading': loading }"
        >
          {{ loading ? '注册中...' : '注册' }}
        </el-button>
      </el-form>
      
      <div class="switch-link">
        已有账号？<router-link to="/login" class="link-animated" @mouseenter="preloadLoginPage">立即登录</router-link>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '@/stores/user.js'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import DynamicBackground from '@/components/DynamicBackground.vue'

export default {
  name: 'RegisterView',
  components: {
    DynamicBackground
  },
  setup() {
    const userStore = useUserStore()
    const router = useRouter()
    const registerFormRef = ref(null)
    const loading = ref(false)
    const cardEntered = ref(false)
    const focusedField = ref('')
    
    const registerForm = reactive({
      username: '',
      password: ''
    })
    
    const onFocus = (field) => {
      focusedField.value = field
    }
    
    const onBlur = () => {
      focusedField.value = ''
    }
    
    const validateUsername = (rule, value, callback) => {
      if (!value) {
        callback(new Error('用户名不能为空'))
      } else if (value.length !== 8) {
        callback(new Error('用户名长度必须为8位'))
      } else if (!/^[a-zA-Z][a-zA-Z0-9]{7}$/.test(value)) {
        callback(new Error('首字符必须是字母，只能包含字母和数字'))
      } else {
        callback()
      }
    }
    
    const validatePassword = (rule, value, callback) => {
      if (!value) {
        callback(new Error('密码不能为空'))
      } else if (value.length !== 6) {
        callback(new Error('密码长度必须为6位'))
      } else if (!/^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6}$/.test(value)) {
        callback(new Error('密码必须包含至少一个特殊字符'))
      } else {
        callback()
      }
    }
    
    const registerRules = {
      username: [{ validator: validateUsername, trigger: 'blur' }],
      password: [{ validator: validatePassword, trigger: 'blur' }]
    }
    
    const handleRegister = async () => {
      if (!registerFormRef.value) return
      
      try {
        await registerFormRef.value.validate()
        loading.value = true
        
        // 模拟API调用延迟
        setTimeout(async () => {
          const result = await userStore.register(registerForm)
          if (result.success) {
            ElMessage.success('注册成功！')
            router.push('/login')
          }
          loading.value = false
        }, 800)
      } catch (error) {
        ElMessage.error(error.message || '注册失败，请检查输入信息')
        loading.value = false
      }
    }
    
    // 预加载登录页面（当用户悬停在登录链接上时）
    const preloadLoginPage = () => {
      import('../views/LoginView.vue').then(() => {
        console.log('Login page preloaded')
      }).catch(err => {
        console.warn('Failed to preload login page:', err)
      })
    }
    
    return {
      registerForm,
      registerRules,
      registerFormRef,
      loading,
      handleRegister,
      cardEntered,
      focusedField,
      onFocus,
      onBlur,
      validateUsername,
      validatePassword,
      preloadLoginPage
    }
  }
}
</script>

<style scoped>
.register-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  position: relative;
}

.rule-text {
  font-size: 14px;
  color: #909399;
  margin-top: 5px;
  line-height: 1.4;
}

.el-form-item {
  margin-bottom: 20px;
}

.form-card {
  width: 100%;
  max-width: 400px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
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
  color: #333;
  font-weight: 600;
  font-size: 28px;
  letter-spacing: 1px;
}

/* 输入框聚焦效果 */
.el-input__wrapper.input-focused {
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.3) !important;
  transform: scale(1.02);
  transition: all 0.2s ease;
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

.animated-form .switch-link {
  animation: slideIn 0.4s 0.4s forwards;
}

@keyframes slideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.submit-btn {
  width: 100%;
  margin-top: 20px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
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
  
  .register-page {
    padding: 10px;
  }
  
  .form-card h2 {
    font-size: 24px;
  }
  
  .submit-btn {
    height: 44px;
    font-size: 15px;
  }
  
  .rule-text {
    font-size: 13px;
  }
}
</style>