import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { setLocalStorage, getLocalStorage, removeLocalStorage } from '@/utils/storage'
import { generateId } from '@/utils/helpers'

const USER_KEY = 'user_info'
const TOKEN_KEY = 'auth_token'
const USERS_KEY = 'users'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const token = ref(null)
  const isAuthenticated = ref(false)
  const rememberMe = ref(false)

  const role = computed(() => userInfo.value?.role || 'guest')
  const isAdmin = computed(() => role.value === 'admin')
  const isRegularUser = computed(() => role.value === 'user')
  const userId = computed(() => userInfo.value?.id || null)
  const username = computed(() => userInfo.value?.username || '')
  const email = computed(() => userInfo.value?.email || '')
  const phone = computed(() => userInfo.value?.phone || '')

  const getAllUsers = () => {
    const users = getLocalStorage(USERS_KEY) || []
    if (users.length === 0) {
      const defaultUsers = [
        {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          phone: '13800138000',
          password: 'admin123',
          role: 'admin',
          createdAt: new Date().toISOString(),
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
        },
        {
          id: '2',
          username: 'user',
          email: 'user@example.com',
          phone: '13900139000',
          password: 'user123',
          role: 'user',
          createdAt: new Date().toISOString(),
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'
        }
      ]
      setLocalStorage(USERS_KEY, defaultUsers)
      return defaultUsers
    }
    return users
  }

  const generateToken = (userId) => {
    return `mock_token_${userId}_${Date.now()}`
  }

  const validateCredentials = (credentials) => {
    const { username, password } = credentials
    const allUsers = getAllUsers()
    const user = allUsers.find(u => 
      (u.username === username || u.email === username || u.phone === username) && 
      u.password === password
    )
    if (user) {
      const { password: _, ...safeUser } = user
      return safeUser
    }
    return null
  }

  const login = async (credentials, rememberMeFlag = false) => {
    const user = validateCredentials(credentials)
    if (!user) {
      throw new Error('用户名或密码错误')
    }

    rememberMe.value = rememberMeFlag
    token.value = generateToken(user.id)
    userInfo.value = user
    isAuthenticated.value = true

    if (rememberMeFlag) {
      setLocalStorage(TOKEN_KEY, token.value, 7 * 24 * 60 * 60 * 1000)
      setLocalStorage(USER_KEY, userInfo.value, 7 * 24 * 60 * 60 * 1000)
    } else {
      sessionStorage.setItem(TOKEN_KEY, token.value)
      sessionStorage.setItem(USER_KEY, JSON.stringify(userInfo.value))
    }

    return { success: true, user }
  }

  const register = async (userData) => {
    const existingUsers = getAllUsers()

    if (existingUsers.some(u => u.username === userData.username)) {
      throw new Error('用户名已存在')
    }

    if (existingUsers.some(u => u.email === userData.email)) {
      throw new Error('邮箱已被注册')
    }

    if (userData.phone && existingUsers.some(u => u.phone === userData.phone)) {
      throw new Error('手机号已被绑定')
    }

    const newUser = {
      id: generateId(),
      ...userData,
      role: 'user',
      createdAt: new Date().toISOString(),
      avatar: userData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`
    }

    const updatedUsers = [...existingUsers, newUser]
    setLocalStorage(USERS_KEY, updatedUsers)

    return { success: true, user: newUser }
  }

  const restoreFromStorage = () => {
    if (getLocalStorage(TOKEN_KEY)) {
      token.value = getLocalStorage(TOKEN_KEY)
      userInfo.value = getLocalStorage(USER_KEY)
      isAuthenticated.value = !!token.value && !!userInfo.value
      rememberMe.value = true
    } else if (sessionStorage.getItem(TOKEN_KEY)) {
      token.value = sessionStorage.getItem(TOKEN_KEY)
      userInfo.value = JSON.parse(sessionStorage.getItem(USER_KEY))
      isAuthenticated.value = !!token.value && !!userInfo.value
      rememberMe.value = false
    }
  }

  const logout = () => {
    userInfo.value = null
    token.value = null
    isAuthenticated.value = false

    removeLocalStorage(TOKEN_KEY)
    removeLocalStorage(USER_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(USER_KEY)
  }

  const updateUserInfo = (updates) => {
    if (!isAuthenticated.value) {
      throw new Error('用户未登录')
    }

    const updatedUser = { ...userInfo.value, ...updates }
    userInfo.value = updatedUser

    const allUsers = getAllUsers()
    const userIndex = allUsers.findIndex(u => u.id === userId.value)

    if (userIndex !== -1) {
      allUsers[userIndex] = { ...allUsers[userIndex], ...updates }
      setLocalStorage(USERS_KEY, allUsers)
    }

    if (rememberMe.value) {
      setLocalStorage(USER_KEY, updatedUser)
    } else {
      sessionStorage.setItem(USER_KEY, JSON.stringify(updatedUser))
    }
  }

  const changePassword = async (oldPassword, newPassword) => {
    if (!isAuthenticated.value) {
      throw new Error('用户未登录')
    }

    const allUsers = getAllUsers()
    const currentUser = allUsers.find(u => u.id === userId.value)

    if (!currentUser || currentUser.password !== oldPassword) {
      throw new Error('原密码错误')
    }

    currentUser.password = newPassword
    setLocalStorage(USERS_KEY, allUsers)

    if (rememberMe.value) {
      setLocalStorage(USER_KEY, { ...userInfo.value })
    } else {
      sessionStorage.setItem(USER_KEY, JSON.stringify({ ...userInfo.value }))
    }

    return { success: true }
  }

  const bindPhone = async (phone) => {
    updateUserInfo({ phone })
    return { success: true }
  }

  return {
    userInfo,
    token,
    isAuthenticated,
    rememberMe,
    role,
    isAdmin,
    isRegularUser,
    userId,
    username,
    email,
    phone,
    getAllUsers,
    login,
    register,
    restoreFromStorage,
    logout,
    updateUserInfo,
    changePassword,
    bindPhone
  }
})
